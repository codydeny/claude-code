export type CacheEditsBlock = {
  type: 'cache_edits'
  edits?: unknown[]
}

export type PinnedCacheEdits = {
  userMessageIndex: number
  block: CacheEditsBlock
}

export type CachedMCState = {
  pinnedEdits: PinnedCacheEdits[]
  toolsSentToAPI: boolean
}

export function createCachedMCState(): CachedMCState {
  return {
    pinnedEdits: [],
    toolsSentToAPI: false,
  }
}

export function markToolsSentToAPI(state: CachedMCState): void {
  state.toolsSentToAPI = true
}

export function resetCachedMCState(state: CachedMCState): void {
  state.pinnedEdits.length = 0
  state.toolsSentToAPI = false
}
