/**
 * WorkflowTool Constants
 */

export const WORKFLOW_TOOL_NAME = 'workflow'

export const WORKFLOW_ACTIONS = {
  START: 'start',
  STOP: 'stop',
  STATUS: 'status',
  LIST: 'list',
} as const

export const WORKFLOW_STATUS = {
  RUNNING: 'running',
  STOPPED: 'stopped',
  ERROR: 'error',
  COMPLETED: 'completed',
} as const
