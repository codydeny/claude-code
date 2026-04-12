import type { Tool } from '../../Tool.js'

export const SuggestBackgroundPRTool = {
  name: 'suggest_background_pr',
  description: 'Placeholder background PR suggestion tool stub',
  inputSchema: {
    type: 'object',
    properties: {},
  },
  call: async () => ({
    type: 'tool_result',
    result: 'SuggestBackgroundPRTool is unavailable in this source build.',
  }),
} as unknown as Tool

export default SuggestBackgroundPRTool
