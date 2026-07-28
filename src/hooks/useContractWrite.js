import { useCallback, useRef, useState } from 'react'
import { ethers } from 'ethers'
import { friendlyTxErrorMessage } from '../lib/errors/txErrors'

/** Requirement: transaction status UX — a confirmation this slow is worth
 * telling the person about instead of leaving them staring at a plain
 * spinner. Doesn't cancel or time out the transaction itself; `tx.wait()`
 * keeps running underneath. */
const SLOW_CONFIRMATION_MS = 45_000

/**
 * Wraps a single on-chain write call with consistent loading/error/success
 * state and optional activity-feed logging. Every transaction panel
 * (Agents, Reputation, Validation, Transfer, Payments, Jobs) shares this
 * instead of re-implementing its own try/catch/finally block.
 */
export function useContractWrite({ address, abi, signer, addActivity }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [confirmingSlow, setConfirmingSlow] = useState(false)

  // Synchronous re-entrancy guard: `loading` state only updates on the
  // next render, so a fast double-click/double-tap on a submit button can
  // fire `execute` twice before React re-renders with the disabled button.
  // This ref is checked and set in the same tick `execute` is called, so
  // the second call is rejected immediately regardless of render timing.
  const inFlightRef = useRef(false)

  const reset = useCallback(() => {
    setError(null)
    setSuccess(null)
    setConfirmingSlow(false)
  }, [])

  const execute = useCallback(
    async (method, args, activityMeta = {}, contractOverride) => {
      if (!signer) {
        setError('Connect your wallet to continue')
        return null
      }

      if (inFlightRef.current) {
        // A submission is already in flight for this hook instance —
        // duplicate-request prevention for double-clicks/double-taps and
        // any other re-entrant call, independent of whether the caller's
        // button is visibly disabled yet.
        return null
      }
      inFlightRef.current = true

      setLoading(true)
      setError(null)
      setSuccess(null)
      setConfirmingSlow(false)

      let slowTimer = null

      try {
        const targetAddress = contractOverride?.address || address
        const targetAbi = contractOverride?.abi || abi
        const contract = new ethers.Contract(targetAddress, targetAbi, signer)
        const tx = await contract[method](...args)

        slowTimer = setTimeout(() => setConfirmingSlow(true), SLOW_CONFIRMATION_MS)
        const receipt = await tx.wait()

        const result = { txHash: tx.hash, receipt }
        setSuccess(result)

        if (addActivity) {
          addActivity({
            status: 'success',
            txHash: tx.hash,
            ...activityMeta,
          })
        }

        return result
      } catch (e) {
        const msg = friendlyTxErrorMessage(e)
        setError(msg)

        if (addActivity) {
          addActivity({
            status: 'error',
            detail: msg,
            ...activityMeta,
            label: activityMeta.failLabel || activityMeta.label,
          })
        }

        return null
      } finally {
        if (slowTimer) clearTimeout(slowTimer)
        setConfirmingSlow(false)
        setLoading(false)
        inFlightRef.current = false
      }
    },
    [address, abi, signer, addActivity]
  )

  return { execute, loading, error, success, confirmingSlow, reset }
}
