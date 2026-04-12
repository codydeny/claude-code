/**
 * Plugin Commands Types
 */

export interface PluginInfo {
  name: string
  version: string
  description?: string
  enabled: boolean
  installed: boolean
}

export interface PluginMarketplaceItem {
  name: string
  displayName: string
  description: string
  version: string
  author?: string
  repository?: string
}

export interface PluginInstallResult {
  success: boolean
  plugin?: PluginInfo
  error?: string
}

export type PluginAction = 'install' | 'uninstall' | 'enable' | 'disable' | 'update'
