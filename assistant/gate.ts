/**
 * Assistant gate - Feature gate for Kairos assistant
 */

export function isKairosEnabled(): boolean {
  return false
}

export function checkKairosGate(): boolean {
  return false
}

export function getKairosConfig(): Record<string, unknown> {
  return {}
}
