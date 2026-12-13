import { describe, expect, it } from "vitest"
import { MAX_OUTPUT_TOKENS, normalizeMaxOutputTokens } from "./output-token-limit"

describe("normalizeMaxOutputTokens", () => {
  it("accepts positive finite token limits and floors fractions", () => {
    expect(normalizeMaxOutputTokens(64_000)).toBe(64_000)
    expect(normalizeMaxOutputTokens("8000")).toBe(8_000)
    expect(normalizeMaxOutputTokens(1.9)).toBe(1)
  })

  it("treats missing, non-positive, and non-finite values as unset", () => {
    expect(normalizeMaxOutputTokens(undefined)).toBeUndefined()
    expect(normalizeMaxOutputTokens("")).toBeUndefined()
    expect(normalizeMaxOutputTokens(0)).toBeUndefined()
    expect(normalizeMaxOutputTokens(-5)).toBeUndefined()
    expect(normalizeMaxOutputTokens(Number.NaN)).toBeUndefined()
    expect(normalizeMaxOutputTokens(Number.POSITIVE_INFINITY)).toBeUndefined()
    expect(normalizeMaxOutputTokens("abc")).toBeUndefined()
  })

  it("clamps absurdly large values to the safety ceiling", () => {
    expect(normalizeMaxOutputTokens(1e12)).toBe(MAX_OUTPUT_TOKENS)
  })
})
