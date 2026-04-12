import React, { useEffect } from 'react'
import { homedir } from 'os'
import { join } from 'path'

export async function computeDefaultInstallDir(): Promise<string> {
  return join(homedir(), '.claude-assistant')
}

export function NewInstallWizard({
  onError,
}: {
  defaultDir: string
  onInstalled: (dir: string) => void
  onCancel: () => void
  onError: (message: string) => void
}): React.ReactNode {
  useEffect(() => {
    onError('Assistant install flow is unavailable in this source build.')
  }, [onError])

  return null
}
