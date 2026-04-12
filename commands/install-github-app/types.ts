/**
 * Install GitHub App Types
 */

export interface GitHubAppInstallState {
  step: 'creating' | 'configuring' | 'complete' | 'error'
  appId?: string
  installationId?: string
  error?: string
}

export interface GitHubAppConfig {
  name: string
  description?: string
  permissions?: Record<string, string>
  events?: string[]
}

export type InstallGitHubAppOutput = {
  success: boolean
  installationId?: string
  error?: string
}
