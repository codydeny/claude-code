import type { Tool } from '../../Tool.js'

export const REPLTool = {
  name: 'repl',
  description: 'Placeholder REPL tool stub for external/source builds',
  inputSchema: {
    type: 'object',
    properties: {},
  },
  call: async () => ({
    type: 'tool_result',
    result: 'REPL tool is unavailable in this source build.',
  }),
} as unknown as Tool

export default REPLTool
