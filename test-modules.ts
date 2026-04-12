// Minimal test to verify modules load
import './global-init.js'

console.log('Loading modules...')

try {
  // Test basic imports
  const { profileCheckpoint } = await import('./utils/startupProfiler.js')
  console.log('✓ startupProfiler loaded')

  // Test MACRO
  console.log('✓ MACRO.VERSION:', (globalThis as any).MACRO?.VERSION)

  // Test React
  const React = await import('react')
  console.log('✓ React loaded')

  console.log('\nAll modules loaded successfully!')
} catch (error) {
  console.error('Error loading modules:', error)
  process.exit(1)
}
