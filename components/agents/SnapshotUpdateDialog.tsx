import React, { useEffect } from 'react'

export function buildMergePrompt(agentType: string, memory: string): string {
  return `Merge the pending ${agentType} memory snapshot into the current conversation context.\n\n${memory}`
}

export function SnapshotUpdateDialog({
  onCancel,
}: {
  agentType: string
  scope: string
  snapshotTimestamp: string
  onComplete: (choice: 'merge' | 'keep' | 'replace') => void
  onCancel: () => void
}): React.ReactNode {
  useEffect(() => {
    onCancel()
  }, [onCancel])

  return null
}
