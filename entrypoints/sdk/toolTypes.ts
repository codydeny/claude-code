/**
 * SDK Tool Types - Types for tool definitions
 */

import type { z } from 'zod'

// Tool Input Schema
export interface ToolInputJSONSchema {
  type: 'object'
  properties?: Record<string, unknown>
  required?: string[]
  additionalProperties?: boolean
}

// Tool Definition
export interface ToolDefinition<TInput = unknown, TOutput = unknown> {
  name: string
  description: string
  inputSchema: ToolInputJSONSchema
  call: (input: TInput) => Promise<TOutput>
}

// Tool Annotations
export interface ToolAnnotations {
  title?: string
  readOnlyHint?: boolean
  destructiveHint?: boolean
  idempotentHint?: boolean
  openWorldHint?: boolean
}

// Tool Progress
export interface ToolProgressData {
  progress?: number
  total?: number
  message?: string
}

// Tool Result
export interface ToolResult<T = unknown> {
  content: T
  isError?: boolean
}

// Any Tool type
export interface AnyTool {
  name: string
  description: string
  inputSchema: ToolInputJSONSchema
  call: (input: unknown) => Promise<unknown>
}

// Tool type alias
export type Tool<TInputSchema extends Record<string, unknown> = Record<string, unknown>, TOutput = unknown, TProgress = ToolProgressData> = {
  name: string
  description: string
  inputSchema: ToolInputJSONSchema
  call: (input: TInputSchema) => Promise<TOutput>
  isConcurrencySafe?: boolean
  progress?: (input: TInputSchema, progress: TProgress) => void
}

// Tools collection
export type Tools = Tool[]
