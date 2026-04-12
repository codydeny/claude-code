/**
 * SDK Utility Types - Types that can't be expressed as Zod schemas
 */

export type NonNullableUsage = {
  inputTokens: number
  outputTokens: number
  cacheReadInputTokens?: number
  cacheCreationInputTokens?: number
}
