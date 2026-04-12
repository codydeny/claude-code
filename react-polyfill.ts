/**
 * React polyfill for useEffectEvent
 * This file adds the experimental useEffectEvent hook to React
 */

import * as React from 'react'

// Polyfill for useEffectEvent
const useEffectEventImpl = <T extends (...args: unknown[]) => unknown>(callback: T): T => {
  const callbackRef = React.useRef(callback)
  callbackRef.current = callback
  return React.useCallback(((...args: unknown[]) => callbackRef.current(...args)) as T, [])
}

// @ts-ignore - Augment React module
React.useEffectEvent = useEffectEventImpl

export { React }
