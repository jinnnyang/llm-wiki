export const MAX_OUTPUT_TOKENS = 1_000_000

/**
 * Normalize an optional model output-token limit.
 *
 * `maxOutputTokens` is a token count, independent from the character-based
 * `maxContextSize` prompt budget. Invalid, non-positive, or non-finite values
 * mean "not configured"; the context-tier fallback handles those.
 */
export function normalizeMaxOutputTokens(value: unknown): number | undefined {
  const parsed =
    typeof value === "number"
      ? value
      : typeof value === "string" && value.trim()
        ? Number(value)
        : Number.NaN
  if (!Number.isFinite(parsed) || parsed <= 0) return undefined
  return Math.min(MAX_OUTPUT_TOKENS, Math.floor(parsed))
}
