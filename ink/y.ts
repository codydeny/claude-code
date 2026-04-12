/**
 * Yoga layout WASI - Native module placeholder
 */

export interface YogaCounters {
  width: number
  height: number
  yogaNode?: unknown
}

export interface YogaNode {
  width: number
  height: number
  yogaNode?: unknown
}

let currentYogaNode: YogaNode | null = null

export function getYogaCounters(): YogaCounters {
  return {
    width: currentYogaNode?.width ?? 0,
    height: currentYogaNode?.height ?? 0,
    yogaNode: currentYogaNode?.yogaNode,
  }
}

export function getYogaNode(): YogaNode | null {
  return currentYogaNode
}

export function setYogaNode(node: YogaNode | null): YogaNode | null {
  currentYogaNode = node
  return currentYogaNode
}

export const yoga = {
  computeLayout: () => {},
  getNodeFree: () => 0,
  measure: () => ({ width: 0, height: 0 }),
}
