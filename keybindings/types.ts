/**
 * Keybindings Types - Types for keyboard shortcut handling
 */

// Parsed keystroke
export interface ParsedKeystroke {
  key: string
  ctrl: boolean
  alt: boolean
  shift: boolean
  meta: boolean
  super: boolean
}

// Chord sequence
export type Chord = ParsedKeystroke[]

// Keybinding context name
export type KeybindingContextName =
  | 'Global'
  | 'Chat'
  | 'Autocomplete'
  | 'Confirmation'
  | 'Help'
  | 'Transcript'
  | 'HistorySearch'
  | 'Task'
  | 'ThemePicker'
  | 'Settings'
  | 'Tabs'
  | 'Attachments'
  | 'Footer'
  | 'MessageSelector'
  | 'DiffDialog'
  | 'ModelPicker'
  | 'Select'
  | 'Plugin'

// Parsed binding
export interface ParsedBinding {
  action: string | null
  chord: Chord
  context: KeybindingContextName
}

// Keybinding block
export interface KeybindingBlock {
  context: KeybindingContextName
  bindings: Record<string, string | null>
  source?: string
}

// Keybinding context
export interface KeybindingContext {
  name: KeybindingContextName
  bindings: ParsedBinding[]
}

// Keybinding match result
export interface KeybindingMatch {
  matched: boolean
  binding?: ParsedBinding
  partial?: boolean
}
