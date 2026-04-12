// Simple test to verify the project can load
import './global-init.js'

console.log('Global init loaded')
console.log('MACRO.VERSION:', (globalThis as any).MACRO?.VERSION)

// Try importing a few modules
try {
  const { profileCheckpoint } = await import('./utils/startupProfiler.js')
  console.log('startupProfiler loaded')
} catch (e) {
  console.error('Failed to load startupProfiler:', e)
}

console.log('Test complete')
