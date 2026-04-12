/**
 * Proactive module - Proactive assistant features
 */

export interface ProactiveConfig {
  enabled: boolean
  interval?: number
  actions?: ProactiveAction[]
}

export interface ProactiveAction {
  type: string
  trigger?: string
  message?: string
}

export function isProactiveEnabled(): boolean {
  return false
}

export function getProactiveConfig(): ProactiveConfig {
  return { enabled: false }
}

export async function runProactiveCheck(): Promise<void> {
  // Placeholder for proactive check logic
}

export const proactiveManager = {
  start: () => {},
  stop: () => {},
  isEnabled: () => false,
}
