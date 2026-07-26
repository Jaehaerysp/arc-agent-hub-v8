import { forwardToCircle } from "../server/services/circleProxyService.js";
import logger from "../server/middleware/logger.js";
import { checkRateLimit, clientKeyFromRequest } from "../server/middleware/rateLimit.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method Not Allowed",
    });
  }

  // See server/middleware/rateLimit.js for the per-instance-memory caveat
  // on serverless — still a meaningful guard against casual abuse of the
  // server's own Circle kit key/quota.
  const { allowed, retryAfterSeconds } = checkRateLimit(clientKeyFromRequest(req));
  if (!allowed) {
    res.setHeader("Retry-After", String(retryAfterSeconds));
    return res.status(429).json({ error: "Rate limited — please try again shortly" });
  }

  try {
    const { path, method, headers, body } = req.body || {};

    const result = await forwardToCircle({
      path,
      method,
      headers,
      body,
    });

    Object.entries(result.headers || {}).forEach(([key, value]) => {
      res.setHeader(key, value);
    });

    return res.status(result.status).send(result.body);
  } catch (err) {
    logger.error("Circle proxy request failed", {
      status: err.upstreamStatus || 500,
      detail: err.message || err.name || "unknown error",
    });

    return res.status(err.upstreamStatus || 500).json({
      error: err.message,
      details: err.responseBody,
    });
  }
}