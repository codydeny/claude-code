/**
 * Message Types - Core message types for the conversation system
 */

// Origin types
export type MessageOrigin =
  | { kind: 'human' }
  | { kind: 'task_notification'; taskId: string }
  | { kind: 'channel'; channelId: string }
  | { kind: 'system' }

// Attachment types
export interface Attachment {
  type: 'image' | 'file' | 'url'
  name?: string
  url?: string
  data?: string
  mediaType?: string
}

// Base Message
export interface Message {
  id: string
  type: 'user' | 'assistant' | 'system' | 'attachment'
  role?: 'user' | 'assistant' | 'system'
  content: MessageContent
  timestamp?: string
  // Extended fields
  uuid?: string
  isVirtual?: boolean
  isMeta?: boolean
  toolUseResult?: boolean
  isCompactSummary?: boolean
  subtype?: string
  origin?: MessageOrigin
  message?: { content: MessageContent }
  attachment?: Attachment
  data?: unknown
  // Additional fields
  sessionId?: string
  model?: string
  stopReason?: string
}

// Message Content
export type MessageContent = string | ContentBlock[]

// Content Blocks
export type ContentBlock =
  | TextBlock
  | ImageBlock
  | ToolUseBlock
  | ToolResultBlock
  | ThinkingBlock

export interface TextBlock {
  type: 'text'
  text: string
}

export interface ImageBlock {
  type: 'image'
  source: {
    type: 'base64' | 'url'
    media_type: string
    data: string
  }
}

export interface ToolUseBlock {
  type: 'tool_use'
  id: string
  name: string
  input: Record<string, unknown>
}

export interface ToolResultBlock {
  type: 'tool_result'
  tool_use_id: string
  content: string | ContentBlock[]
  is_error?: boolean
}

export interface ThinkingBlock {
  type: 'thinking'
  thinking: string
}

// Conversation
export interface Conversation {
  id: string
  messages: Message[]
  created_at: string
  updated_at: string
  metadata?: ConversationMetadata
}

export interface ConversationMetadata {
  title?: string
  model?: string
  project?: string
}

// Message Delta (for streaming)
export interface MessageDelta {
  type: 'text_delta' | 'input_json_delta' | 'thinking_delta'
  delta?: string
  partial_json?: string
}

// Message Usage
export interface MessageUsage {
  input_tokens: number
  output_tokens: number
  cache_read_input_tokens?: number
  cache_creation_input_tokens?: number
}

// Message with usage
export interface MessageWithUsage extends Message {
  usage?: MessageUsage
  model?: string
  stop_reason?: string
}

// User Message with uuid
export interface UserMessage extends Message {
  type: 'user'
  uuid?: string
  content: MessageContent
}

// Assistant Message
export interface AssistantMessage extends Message {
  type: 'assistant'
  content: MessageContent
}

// System Message
export interface SystemMessage extends Message {
  type: 'system'
  subtype?: string
  content: MessageContent
}

// Progress Message (generic for tool progress)
export interface ProgressMessage<T = unknown> {
  type: 'progress'
  progress: number
  total?: number
  message?: string
  data?: T
}

// Transcript Message (for session storage)
export interface TranscriptMessage extends Message {
  id: string
  uuid?: string
  timestamp: string
  usage?: MessageUsage
}

// Attachment Message
export interface AttachmentMessage extends Message {
  type: 'attachment'
  attachment: Attachment
}
