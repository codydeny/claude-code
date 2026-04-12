/**
 * Assistant module - Kairos assistant features
 */

export interface AssistantConfig {
  enabled: boolean
  mode?: 'inline' | 'sidebar'
}

export interface AssistantSession {
  id: string
  createdAt: string
}

export function isAssistantEnabled(): boolean {
  return false
}

export function getAssistantConfig(): AssistantConfig {
  return { enabled: false }
}

export async function initializeAssistant(): Promise<void> {
  // Placeholder for assistant initialization
}

export const assistantManager = {
  start: async () => {},
  stop: () => {},
  isEnabled: () => false,
}
