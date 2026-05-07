import api from './index'

export function recordUsage(toolName) {
  return api.post('/tools/record', { toolName })
}
