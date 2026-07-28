// Generic on-chain write — error classification.
//
// Bridge (`bridgeErrors.js`) and Swap (`swapErrors.js`) each already map
// their raw `e?.reason || e?.shortMessage || e?.message` string onto a
// small set of human labels/descriptions so their UIs never show a raw
// provider string. Every OTHER write in this app — Payments, Transfer,
// Agents registration, Reputation feedback, Validation requests, Jobs —
// goes through the shared `useContractWrite`/`useAsyncAction` hooks
// instead, which until now only did the raw-string fallback with no
// classification step. This module gives those flows the same
// treatment, so "user-friendly error messages" is a property of the two
// shared hooks (and therefore every feature built on them) instead of
// something each feature has to opt into separately.
//
// Deliberately generic (no bridge/swap-specific cases like attestation or
// quotes) — those two features keep their own richer classifiers.

export const TX_ERROR_KIND = {
  USER_REJECTED: 'user_rejected',
  WALLET_REQUEST_PENDING: 'wallet_request_pending',
  INSUFFICIENT_FUNDS: 'insufficient_funds',
  NETWORK_UNAVAILABLE: 'network_unavailable',
  RPC_FAILURE: 'rpc_failure',
  TIMEOUT: 'timeout',
  NONCE_ERROR: 'nonce_error',
  GAS_ERROR: 'gas_error',
  CONTRACT_REVERTED: 'contract_reverted',
  WALLET_NOT_CONNECTED: 'wallet_not_connected',
  UNKNOWN: 'unknown',
}

const PATTERNS = [
  { kind: TX_ERROR_KIND.USER_REJECTED, test: /user rejected|user denied|action_rejected/i },
  { kind: TX_ERROR_KIND.WALLET_REQUEST_PENDING, test: /already pending|-32002/i },
  { kind: TX_ERROR_KIND.INSUFFICIENT_FUNDS, test: /insufficient funds|exceeds balance|transfer amount exceeds balance|insufficient balance/i },
  { kind: TX_ERROR_KIND.NONCE_ERROR, test: /nonce too low|nonce has already been used|replacement transaction underpriced/i },
  { kind: TX_ERROR_KIND.GAS_ERROR, test: /out of gas|gas required exceeds allowance|cannot estimate gas/i },
  { kind: TX_ERROR_KIND.TIMEOUT, test: /timeout|timed out/i },
  { kind: TX_ERROR_KIND.NETWORK_UNAVAILABLE, test: /network error|failed to fetch|could not detect network|no wallet extension|no provider/i },
  { kind: TX_ERROR_KIND.WALLET_NOT_CONNECTED, test: /connect your wallet/i },
  { kind: TX_ERROR_KIND.RPC_FAILURE, test: /rpc|call revert|missing revert data|-3200[0-9]/i },
  { kind: TX_ERROR_KIND.CONTRACT_REVERTED, test: /execution reverted|revert(ed)?[: ]/i },
]

/** Turns a raw error (or precondition string) into the plain string this app's `error` state has always held, plus a classification for callers that want to branch on it (retry affordance, icon, etc.). Never throws. */
export function classifyTxError(err) {
  if (!err) return { kind: TX_ERROR_KIND.UNKNOWN, message: null }
  const raw = typeof err === 'string' ? err : err?.reason || err?.shortMessage || err?.message || null
  if (!raw) return { kind: TX_ERROR_KIND.UNKNOWN, message: null }
  const match = PATTERNS.find((p) => p.test.test(raw))
  return { kind: match ? match.kind : TX_ERROR_KIND.UNKNOWN, message: raw }
}

export const TX_ERROR_FRIENDLY_MESSAGE = {
  [TX_ERROR_KIND.USER_REJECTED]: 'Transaction rejected in your wallet.',
  [TX_ERROR_KIND.WALLET_REQUEST_PENDING]: 'Your wallet already has a pending request — open it to confirm or reject that first.',
  [TX_ERROR_KIND.INSUFFICIENT_FUNDS]: "You don't have enough balance to cover this transaction.",
  [TX_ERROR_KIND.NETWORK_UNAVAILABLE]: "Couldn't reach the network. Check your connection and wallet extension, then try again.",
  [TX_ERROR_KIND.RPC_FAILURE]: 'The network had trouble processing this request. Please try again in a moment.',
  [TX_ERROR_KIND.TIMEOUT]: 'This is taking longer than expected. Check the explorer before retrying so you don\u2019t send it twice.',
  [TX_ERROR_KIND.NONCE_ERROR]: 'Another transaction from this wallet is still in flight. Wait for it to confirm, then try again.',
  [TX_ERROR_KIND.GAS_ERROR]: "This transaction couldn't be estimated — it would likely fail on-chain. Double check the amount and recipient.",
  [TX_ERROR_KIND.CONTRACT_REVERTED]: 'The contract rejected this transaction.',
  [TX_ERROR_KIND.WALLET_NOT_CONNECTED]: 'Connect your wallet to continue.',
  [TX_ERROR_KIND.UNKNOWN]: 'Transaction failed. Please try again.',
}

/**
 * One-call convenience for the hooks: classify `err`, and return a
 * message that prefers the friendly copy above but falls back to the
 * raw provider string for kinds that don't have one yet, so nothing
 * regresses to a blank message for a case this list hasn't seen before.
 */
export function friendlyTxErrorMessage(err) {
  const { kind, message } = classifyTxError(err)
  return TX_ERROR_FRIENDLY_MESSAGE[kind] || message || TX_ERROR_FRIENDLY_MESSAGE[TX_ERROR_KIND.UNKNOWN]
}
