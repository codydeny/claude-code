/**
 * React Compiler Runtime - Type declarations
 * This provides type definitions for React Compiler's runtime functions
 */

declare module 'react/compiler-runtime' {
  // $c function for component memoization
  export const c: <T>(component: T) => T
  export function $c<T>(component: T): T
  export function $i<T>(value: T): T
  export function $memo<T>(factory: () => T, deps: unknown[]): T
  export function $useMemo<T>(factory: () => T, deps: unknown[]): T
  export function $useCallback<T extends (...args: unknown[]) => unknown>(callback: T, deps: unknown[]): T
  export function $useState<T>(initial: T): [T, (value: T) => void]
  export function $useRef<T>(initial: T): { current: T }
  export function $useEffect(effect: () => void | (() => void), deps: unknown[]): void
  export function useMemoCache<T>(size: number): T[]
  export function useFragment<T>(fragment: T): T

  // Default export for named exports
  const _default: {
    c: typeof c
    $c: typeof $c
    $i: typeof $i
    $memo: typeof $memo
    $useMemo: typeof $useMemo
    $useCallback: typeof $useCallback
    $useState: typeof $useState
    $useRef: typeof $useRef
    $useEffect: typeof $useEffect
    useMemoCache: typeof useMemoCache
    useFragment: typeof useFragment
  }
  export default _default
}
