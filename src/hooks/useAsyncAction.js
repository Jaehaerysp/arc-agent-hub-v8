import { useCallback, useRef, useState } from 'react'
import { friendlyTxErrorMessage } from '../lib/errors/txErrors'

/**
 * Same loading/error/success/reset shape as useContractWrite, generalized to
 * wrap an arbitrary async function instead of a single contract method call.
 * Used for jobs.js helpers (createJob, submitDeliverable, completeJob) that
 * do more than one thing (event parsing, hashing) so they aren't a fit for
 * useContractWrite's single execute(method, args) call.
 */
export function useAsyncAction() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  // Same synchronous re-entrancy guard as useContractWrite — see its
  // comment for why a ref (not just the `loading` state) is needed to
  // stop a double-click/double-tap from starting the wrapped async
  // function twice.
  const inFlightRef = useRef(false)

  const reset = useCallback(() => {
    setError(null)
    setSuccess(null)
  }, [])

  const run = useCallback(async (fn) => {
    if (inFlightRef.current) return null
    inFlightRef.current = true

    setLoading(true)
    setError(null)
    setSuccess(null)

    try {
      const result = await fn()
      setSuccess(result)
      return result
    } catch (e) {
      const msg = friendlyTxErrorMessage(e)
      setError(msg)
      return null
    } finally {
      setLoading(false)
      inFlightRef.current = false
    }
  }, [])

  return { run, loading, error, success, reset }
}
