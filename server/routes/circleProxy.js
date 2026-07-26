import { Router } from 'express'
import { forwardToCircle } from '../services/circleProxyService.js'
import { checkRateLimit, clientKeyFromRequest } from '../middleware/rateLimit.js'

const router = Router()

/**
 * POST /api/circle-proxy
 *
 * Body: { path, method, headers, body } — the request the frontend's
 * fetch interceptor (src/features/swap/services/circleProxyBridge.js)
 * captured from AppKit's own outbound call to Circle, forwarded here so
 * it can be re-sent server-to-server (immune to CORS) with the real kit
 * key attached. Never signs anything — see server/services/circleProxyService.js.
 *
 * Rate limited per client IP (see ../middleware/rateLimit.js) since this
 * route spends the server's own Circle kit key/quota on every call.
 */
router.post('/', async (req, res, next) => {
  const { allowed, retryAfterSeconds } = checkRateLimit(clientKeyFromRequest(req))
  if (!allowed) {
    res.setHeader('Retry-After', String(retryAfterSeconds))
    return res.status(429).json({ error: 'Rate limited — please try again shortly' })
  }

  try {
    const { path, method, headers, body } = req.body || {}
    const result = await forwardToCircle({ path, method, headers, body })

    res.status(result.status)
    for (const [key, value] of Object.entries(result.headers)) {
      res.setHeader(key, value)
    }
    res.send(result.body)
  } catch (err) {
    next(err)
  }
})

export default router
