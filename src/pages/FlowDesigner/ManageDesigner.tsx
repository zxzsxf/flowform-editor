import React, { useEffect, useMemo, useState } from 'react'
import { Alert, Typography } from 'antd'
import { createDesigner, KeyCode, Shortcut } from '@designable/core'
import { transformToSchema, transformToTreeNode } from '@designable/formily-transformer'
import FFDesigner from '@/components/designable/designable'
import { MANAGE_CHANNEL, MANAGE_VERSION, ManageSchema } from '@/manage/protocol'
import { createManageSession } from '@/manage/session'

export const ManageDesigner: React.FC = () => {
  const [initialized, setInitialized] = useState(false)
  const [error, setError] = useState('')
  const connection = useMemo(() => {
    const params = new URLSearchParams(window.location.search)
    const kind = params.get('kind')
    const sessionId = params.get('sessionId') || ''
    try {
      const origin = new URL(params.get('parentOrigin') || '').origin
      if (
        !['http:', 'https:'].includes(new URL(origin).protocol) ||
        !sessionId ||
        (kind !== 'templates' && kind !== 'component-configs') ||
        window.parent === window
      )
        return null
      return { origin, sessionId, kind: kind as 'templates' | 'component-configs' }
    } catch {
      return null
    }
  }, [])

  const engine = useMemo(
    () =>
      createDesigner({
        rootComponentName: 'Form',
        shortcuts: [
          new Shortcut({
            codes: [
              [KeyCode.Meta, KeyCode.S],
              [KeyCode.Control, KeyCode.S],
            ],
            handler: () => {
              if (!connection) return
              window.parent.postMessage(
                {
                  channel: MANAGE_CHANNEL,
                  version: MANAGE_VERSION,
                  sessionId: connection.sessionId,
                  requestId: `save:${Date.now()}`,
                  type: 'save',
                },
                connection.origin,
              )
            },
          }),
        ],
      }),
    [connection],
  )

  useEffect(() => {
    if (!connection) return
    const receive = createManageSession({
      ...connection,
      parent: window.parent,
      initialize: schema => {
        engine.setCurrentTree(transformToTreeNode({ schema: schema as any }))
        setInitialized(true)
        setError('')
      },
      readSchema: () => transformToSchema(engine.getCurrentTree()).schema as ManageSchema,
      onError: setError,
    })
    window.addEventListener('message', receive)
    return () => window.removeEventListener('message', receive)
  }, [connection, engine])

  if (!connection) return <Alert type="error" message="管理模式参数无效，请从管理页面打开编辑器" />

  return (
    <FFDesigner
      engine={engine}
      actions={
        error ? (
          <Typography.Text type="danger">{error}</Typography.Text>
        ) : (
          <Typography.Text>{initialized ? '请在上方保存草稿或发布' : '等待管理页面初始化...'}</Typography.Text>
        )
      }
    />
  )
}
