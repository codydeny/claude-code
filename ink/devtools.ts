/**
 * Ink DevTools integration stub
 */

export function connectToDevTools(): void {
  // No-op - react-devtools-core not installed
}

export function disconnectFromDevTools(): void {
  // No-op
}

export const devtools = {
  connect: connectToDevTools,
  disconnect: disconnectFromDevTools,
}

export default devtools
