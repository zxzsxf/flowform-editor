import {
  isManageMessage,
  isManageSchema,
  MANAGE_CHANNEL,
  MANAGE_VERSION,
  ManageMessage,
  ManageSchema,
} from './protocol'

interface SessionOptions {
  origin: string
  sessionId: string
  parent: Window
  initialize: (schema: ManageSchema) => void
  readSchema: () => ManageSchema
  onError: (message: string) => void
}

export const createManageSession = (options: SessionOptions) => {
  let initialized = false
  return (event: MessageEvent) => {
    if (
      event.source !== options.parent ||
      event.origin !== options.origin ||
      !isManageMessage(event.data) ||
      event.data.sessionId !== options.sessionId
    )
      return
    const message = event.data
    const envelope = {
      channel: MANAGE_CHANNEL,
      version: MANAGE_VERSION,
      sessionId: options.sessionId,
      requestId: message.requestId,
    } as const
    const respond = (payload: ManageMessage) => options.parent.postMessage(payload, options.origin)
    try {
      if (message.type === 'connect') {
        respond({ ...envelope, type: 'ready' })
      } else if (message.type === 'initialize') {
        if (!initialized) {
          options.initialize(message.schema)
          initialized = true
        }
        respond({ ...envelope, type: 'initialized' })
      } else if (message.type === 'read-schema') {
        if (!initialized) throw new Error('编辑器尚未初始化')
        const schema = options.readSchema()
        if (!isManageSchema(schema) || schema.type !== 'object') {
          throw new Error('设计器返回了无效的 schema')
        }
        respond({ ...envelope, type: 'schema', schema })
      }
    } catch (cause) {
      const message = (cause as Error).message || '设计数据处理失败'
      options.onError(message)
      respond({ ...envelope, type: 'error', message })
    }
  }
}
