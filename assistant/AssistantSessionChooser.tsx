import React, { useEffect } from 'react'

export type AssistantSession = {
  id: string
  title?: string
}

export function AssistantSessionChooser({
  onCancel,
}: {
  sessions: AssistantSession[]
  onSelect: (id: string) => void
  onCancel: () => void
}): React.ReactNode {
  useEffect(() => {
    onCancel()
  }, [onCancel])

  return null
}
