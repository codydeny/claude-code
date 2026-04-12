/**
 * Generated Settings Types
 * This file is auto-generated from settings JSON schema
 */

export interface Settings {
  // Model settings
  model?: string
  fallbackModel?: string

  // Permission settings
  permissions?: {
    allow?: string[]
    deny?: string[]
    defaultMode?: 'accept' | 'accept-all' | 'default'
  }

  // MCP settings
  mcpServers?: Record<string, McpServerConfig>

  // Thinking settings
  thinking?: ThinkingConfig

  // Output settings
  outputStyle?: string

  // Other settings
  apiKey?: string
  apiUrl?: string

  // Feature flags
  enableTelemetry?: boolean
  enableBetaFeatures?: boolean

  // Agent settings
  agents?: Record<string, AgentDefinition>
}

export interface McpServerConfig {
  type?: 'stdio' | 'sse' | 'http'
  command?: string
  args?: string[]
  env?: Record<string, string>
  url?: string
  headers?: Record<string, string>
}

export interface ThinkingConfig {
  type: 'adaptive' | 'enabled' | 'disabled'
  budgetTokens?: number
}

export interface AgentDefinition {
  name: string
  description?: string
  model?: string
  systemPrompt?: string
  tools?: string[]
}

// Settings scope
export type SettingsScope = 'user' | 'project' | 'local'

// Settings with source info
export interface SettingsWithSource {
  settings: Settings
  source: SettingsScope
  path?: string
}
