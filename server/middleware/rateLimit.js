// Minimal in-memory rate limiter for the Circle proxy endpoint.
//
// Deliberately dependency-free (no express-rate-limit) — this is the only
// rate-limited route in the app, and a fixed-window counter keyed by
// client IP is enough to stop casual abuse of the server's real Circle kit
// key/quota without adding a new package.
//
// Known limitation, stated plainly rather than glossed over: this is
// per-process, in-memory state. It works as intended for the Express
// server (server/app.js), which is a long-running process. On a
// serverless deployment (api/circle-proxy.js on Vercel), each cold-started
// instance gets its own counter, so the *effective* limit under heavy
// concurrent cold starts is higher than the configured value — this is a
// best-effort guard against casual abuse, not a substitute for a shared
// store (Redis/Upstash) if this ever needs to be airtight under serverless
// scale-out. Documented here rather than silently assumed to be exact.

const WINDOW_MS = Number(process.env.CIRCLE_PROXY_RATE_WINDOW_MS) || 60_000
const MAX_REQUESTS = Number(process.env.CIRCLE_PROXY_RATE_MAX) || 20

// key -> { count, windowStart }
const hits = new Map()

// Bound memory growth: periodically drop entries whose window has expired.
// setInterval is fine in the long-running Express process; in the
// serverless function this simply won't fire before the instance is
// recycled, which is harmless (the Map is per-instance anyway).
const sweepTimer = setInterval(() => {
  const now = Date.now()
  for (const [key, entry] of hits) {
    if (now - entry.windowStart > WINDOW_MS) hits.delete(key)
  }
}, WINDOW_MS)
if (typeof sweepTimer.unref === 'function') sweepTimer.unref()

/**
 * @param {string} key - identifier for the caller, typically their IP.
 * @returns {{ allowed: boolean, retryAfterSeconds: number, remaining: number }}
 */
export function checkRateLimit(key) {
  const now = Date.now()
  const entry = hits.get(key)

  if (!entry || now - entry.windowStart > WINDOW_MS) {
    hits.set(key, { count: 1, windowStart: now })
    return { allowed: true, retryAfterSeconds: 0, remaining: MAX_REQUESTS - 1 }
  }

  if (entry.count >= MAX_REQUESTS) {
    const retryAfterSeconds = Math.ceil((entry.windowStart + WINDOW_MS - now) / 1000)
    return { allowed: false, retryAfterSeconds: Math.max(retryAfterSeconds, 1), remaining: 0 }
  }

  entry.count += 1
  return { allowed: true, retryAfterSeconds: 0, remaining: MAX_REQUESTS - entry.count }
}

/** Best-effort client identifier — works the same for Express (req.ip) and a raw Node/Vercel request. */
export function clientKeyFromRequest(req) {
  const forwarded = req.headers?.['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim()
  }
  return req.ip || req.socket?.remoteAddress || 'unknown'
}

export default checkRateLimit
