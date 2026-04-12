/**
 * File persistence types
 */

// Default upload concurrency
export const DEFAULT_UPLOAD_CONCURRENCY = 5

// File count limit
export const FILE_COUNT_LIMIT = 100

// Outputs subdirectory name
export const OUTPUTS_SUBDIR = 'outputs'

// Turn start time type
export type TurnStartTime = number

// Persisted file info
export interface PersistedFile {
  path: string
  fileId: string
  size?: number
}

// Failed persistence info
export interface FailedPersistence {
  path: string
  error: string
}

// Files persisted event data
export interface FilesPersistedEventData {
  sessionId: string
  persistedFiles: PersistedFile[]
  failedFiles: FailedPersistence[]
  totalSize: number
  duration: number
}
