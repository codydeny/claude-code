/**
 * Global type declarations for Bun macros and other globals
 */

// Bun MACRO - compile-time macro for embedding values
declare const MACRO: {
  VERSION: string
  [key: string]: string | number | boolean
}

// Feature flag function from bun:bundle
declare module 'bun:bundle' {
  export function feature(name: string): boolean
}

// Extend global scope
declare global {
  const MACRO: {
    VERSION: string
    [key: string]: string | number | boolean
  }
}

export {}
