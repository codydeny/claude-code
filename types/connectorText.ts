/**
 * Connector Text Types - Types for connector text blocks
 */

// Connector text block
export interface ConnectorTextBlock {
  type: 'connector_text'
  text: string
  connectorId?: string
  metadata?: Record<string, unknown>
}

// Type guard for connector text block
export function isConnectorTextBlock(block: unknown): block is ConnectorTextBlock {
  return (
    block !== null &&
    typeof block === 'object' &&
    'type' in block &&
    (block as { type: string }).type === 'connector_text'
  )
}

// Create connector text block
export function createConnectorTextBlock(
  text: string,
  connectorId?: string,
  metadata?: Record<string, unknown>,
): ConnectorTextBlock {
  return {
    type: 'connector_text',
    text,
    connectorId,
    metadata,
  }
}
