import type { Tool } from '../../Tool.js'

export const VerifyPlanExecutionTool = {
  name: 'verify_plan_execution',
  description: 'Placeholder verify plan execution tool stub',
  inputSchema: {
    type: 'object',
    properties: {},
  },
  call: async () => ({
    type: 'tool_result',
    result: 'VerifyPlanExecutionTool is unavailable in this source build.',
  }),
} as unknown as Tool

export default VerifyPlanExecutionTool
