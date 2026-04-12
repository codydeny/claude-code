/**
 * Generated SDK Core Types
 * This file is auto-generated from coreSchemas.ts
 */

// Usage & Model Types
export interface ModelUsage {
  inputTokens: number
  outputTokens: number
  cacheReadInputTokens: number
  cacheCreationInputTokens: number
  webSearchRequests: number
  costUSD: number
  contextWindow: number
  maxOutputTokens: number
}

// Output Format Types
export type OutputFormatType = 'json_schema'

export interface BaseOutputFormat {
  type: OutputFormatType
}

export interface JsonSchemaOutputFormat {
  type: 'json_schema'
  schema: Record<string, unknown>
}

export type OutputFormat = JsonSchemaOutputFormat

// Config Types
export type ApiKeySource = 'user' | 'project' | 'org' | 'temporary' | 'oauth'

export type ConfigScope = 'local' | 'user' | 'project'

export type SdkBeta = 'context-1m-2025-08-07'

export interface ThinkingAdaptive {
  type: 'adaptive'
}

export interface ThinkingEnabled {
  type: 'enabled'
  budgetTokens?: number
}

export interface ThinkingDisabled {
  type: 'disabled'
}

export type ThinkingConfig = ThinkingAdaptive | ThinkingEnabled | ThinkingDisabled

// MCP Server Config Types
export interface McpStdioServerConfig {
  type?: 'stdio'
  command: string
  args?: string[]
  env?: Record<string, string>
}

export interface McpSSEServerConfig {
  type: 'sse'
  url: string
  headers?: Record<string, string>
}

export interface McpHttpServerConfig {
  type: 'http'
  url: string
  headers?: Record<string, string>
}

export interface McpSdkServerConfig {
  type: 'sdk'
  name: string
}

export type McpServerConfigForProcessTransport =
  | McpStdioServerConfig
  | McpSSEServerConfig
  | McpHttpServerConfig
  | McpSdkServerConfig

// SDK Message Types
export type SDKMessage =
  | SDKUserMessage
  | SDKAssistantMessage
  | SDKResultMessage
  | SDKSystemMessage

export interface SDKUserMessage {
  type: 'user'
  content: string
  uuid?: string
}

export interface SDKAssistantMessage {
  type: 'assistant'
  content: string
}

export interface SDKResultMessage {
  type: 'result'
  subtype: 'success' | 'error'
  content?: string
  error?: string
}

export interface SDKSystemMessage {
  type: 'system'
  subtype: string
  content?: string
}

export interface SDKStreamlinedTextMessage {
  type: 'streamlined_text'
  content: string
}

export interface SDKStreamlinedToolUseSummaryMessage {
  type: 'streamlined_tool_use_summary'
  toolName: string
  result: string
}

export interface SDKPostTurnSummaryMessage {
  type: 'post_turn_summary'
  usage?: ModelUsage
}

// Account Info
export interface AccountInfo {
  email?: string
  subscriptionType?: string
  organizationId?: string
}

// Model Info
export interface ModelInfo {
  id: string
  name: string
  provider: string
  contextWindow: number
  maxOutputTokens?: number
}

// Agent Types
export interface AgentDefinition {
  name: string
  description?: string
  model?: string
  systemPrompt?: string
  tools?: string[]
}

export interface AgentInfo {
  name: string
  description?: string
  model?: string
}

// Permission Types
export type PermissionMode = 'default' | 'accept' | 'accept-all'

export interface PermissionUpdate {
  mode: PermissionMode
  toolName?: string
}

// Hook Types
export type HookEvent =
  | 'PreToolUse'
  | 'PostToolUse'
  | 'PostToolUseFailure'
  | 'Notification'
  | 'UserPromptSubmit'
  | 'SessionStart'
  | 'SessionEnd'
  | 'Stop'
  | 'StopFailure'
  | 'SubagentStart'
  | 'SubagentStop'
  | 'PreCompact'
  | 'PostCompact'
  | 'PermissionRequest'
  | 'PermissionDenied'
  | 'Setup'
  | 'TeammateIdle'
  | 'TaskCreated'
  | 'TaskCompleted'
  | 'Elicitation'
  | 'ElicitationResult'
  | 'ConfigChange'
  | 'WorktreeCreate'
  | 'WorktreeRemove'
  | 'InstructionsLoaded'
  | 'CwdChanged'
  | 'FileChanged'

export interface HookInput {
  event: HookEvent
  data?: unknown
}

// Slash Command
export interface SlashCommand {
  name: string
  description?: string
}

// Fast Mode State
export interface FastModeState {
  enabled: boolean
  model?: string
}

// Session Info
export interface SDKSessionInfo {
  id: string
  model: string
  createdAt?: string
  updatedAt?: string
}

// Exit Reason
export type ExitReason =
  | 'clear'
  | 'resume'
  | 'logout'
  | 'prompt_input_exit'
  | 'other'
  | 'bypass_permissions_disabled'

// McpServerStatus
export interface McpServerStatus {
  name: string
  status: 'connected' | 'disconnected' | 'error'
  error?: string
}

// RewindFilesResult
export interface RewindFilesResult {
  success: boolean
  files?: string[]
  error?: string
}

// PermissionResult
export interface PermissionResult {
  granted: boolean
  reason?: string
}

// SDK User Message Replay
export interface SDKUserMessageReplay extends SDKUserMessage {
  replay: true
}

// SDK Result Success
export interface SDKResultSuccess {
  type: 'result'
  subtype: 'success'
  result?: unknown
}

// SDK Result Error
export interface SDKResultError {
  type: 'result'
  subtype: 'error'
  error?: string
}

export type SDKResult = SDKResultSuccess | SDKResultError
