/**
 * Global runtime values for Bun macros
 * These are injected at build time in the official build
 */

// Initialize MACRO if not already defined
if (typeof (globalThis as any).MACRO === 'undefined') {
  (globalThis as any).MACRO = {
    VERSION: '0.1.0',
    BUILD: 'dev',
    COMMIT: 'local',
  }
}

// Feature flag function stub
if (typeof (globalThis as any).feature === 'undefined') {
  (globalThis as any).feature = (_name: string): boolean => false
}
