/**
 * React useEffectEvent polyfill
 */

import React from 'react'

// Polyfill for useEffectEvent (experimental React feature)
export const useEffectEvent = <T extends (...args: unknown[]) => unknown>(callback: T): T => {
  const callbackRef = React.useRef(callback)
  callbackRef.current = callback
  return React.useCallback(((...args: unknown[]) => callbackRef.current(...args)) as T, [])
}

// Augment React module
declare module 'react' {
  export function useEffectEvent<T extends (...args: unknown[]) => unknown>(callback: T): T
}
