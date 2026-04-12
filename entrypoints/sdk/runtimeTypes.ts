/**
 * SDK Runtime Types - Non-serializable types with methods and callbacks
 */

import type { HookEvent, HookInput } from './coreTypes.generated.js'

// Callback types
export type HookCallback = (input: HookInput) => Promise<unknown> | unknown
export type PermissionCallback = (request: PermissionRequest) => Promise<PermissionDecision> | PermissionDecision
export type MessageCallback = (message: SDKMessage) => void

// Permission types
export interface PermissionRequest {
  type: string
  toolName?: string
  input?: unknown
  message?: string
}

export type PermissionDecision = 'allow' | 'deny' | 'ask'

// SDK Runtime Interface
export interface SDKRuntime {
  onMessage(callback: MessageCallback): void
  onHook(event: HookEvent, callback: HookCallback): void
  onPermission(callback: PermissionCallback): void
}

// Re-export message types
import type { SDKMessage } from './coreTypes.generated.js'

// Registered Hook Matcher
export interface RegisteredHookMatcher {
  callbackId: string
  matcher?: string
  timeout?: number
  callback: HookCallback
}
