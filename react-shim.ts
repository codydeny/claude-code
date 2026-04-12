// React Module Shim - adds useEffectEvent polyfill
import * as React from 'react'

// Polyfill for useEffectEvent (experimental React feature)
export const useEffectEvent = <T extends (...args: unknown[]) => unknown>(callback: T): T => {
  const callbackRef = React.useRef(callback)
  callbackRef.current = callback
  return React.useCallback(((...args: unknown[]) => callbackRef.current(...args)) as T, [])
}

// Re-export everything from React
export * from 'react'
export default React.default || React
