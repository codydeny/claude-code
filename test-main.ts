// Test main program initialization
import './global-init.js'

console.log('Testing main program initialization...\n')

try {
  // Test that we can import main modules
  console.log('1. Testing utils/startupProfiler...')
  const { profileCheckpoint } = await import('./utils/startupProfiler.js')
  profileCheckpoint('test_start')
  console.log('   ✓ OK')

  console.log('2. Testing utils/settings/mdm/rawRead...')
  const { startMdmRawRead } = await import('./utils/settings/mdm/rawRead.js')
  console.log('   ✓ OK')

  console.log('3. Testing bootstrap/state...')
  const bootstrap = await import('./bootstrap/state.js')
  console.log('   ✓ OK, exports:', Object.keys(bootstrap).slice(0, 5).join(', '))

  console.log('4. Testing context...')
  const { getSystemContext } = await import('./context.js')
  console.log('   ✓ OK')

  console.log('5. Testing Tool.ts...')
  await import('./Tool.ts')
  console.log('   ✓ OK')

  console.log('6. Testing commands.ts...')
  await import('./commands.js')
  console.log('   ✓ OK')

  console.log('\n✅ All core modules loaded successfully!')
  console.log('\nThe project is ready for development.')
  console.log('Run: bun run main.tsx (requires interactive terminal)')

} catch (error) {
  console.error('\n❌ Error:', error)
  process.exit(1)
}
