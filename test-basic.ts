// Test basic program functionality
import './global-init.js'

console.log('Starting test...')

// Test feature function (must be in if statement)
const testFeature = feature('test') ? true : false
console.log('feature test:', testFeature)

// Test basic imports
console.log('Testing basic imports...')
console.log('MACRO:', (globalThis as any).MACRO)

// Test process.argv
console.log('process.argv:', process.argv)

console.log('Test complete!')

// Bun bundle feature function
function feature(_name: string): boolean {
  return false
}
