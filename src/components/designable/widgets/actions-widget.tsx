import React from 'react'
import { Button, Popover, Space, Typography } from 'antd'
import { Engine } from '@designable/core'
import { transformToSchema } from '@designable/formily-transformer'
import { observer } from '@formily/reactive-react'
import { saveStructure } from '@/api'
import { getQuery } from '@/utils/query-params'
import { getGlobalInfo } from '@/utils/get-global-info'

interface ActionsWidgetProps {
  engine: Engine
  onSave?: () => void
  onReturn?: () => void
  saving?: boolean
  saved?: boolean
  error?: string
}

export const ActionsWidget = observer(({ engine, onSave, onReturn, saving, saved, error }: ActionsWidgetProps) => {
  const { isPreview, scene } = getGlobalInfo()
  const saveLegacy = async () => {
    if (scene !== 'frontEnd') return
    try {
      const { schema } = transformToSchema(engine.getCurrentTree())
      const res = await saveStructure({
        formCode: getQuery('formCode'),
        flowformSchema: schema,
        time: new Date().getTime(),
      })
      if (res.data.code !== 0 || !res.data.data?.isSaveSuccess) throw res
      console.log('保存成功')
    } catch (cause) {
      console.error('保存失败', cause)
    }
  }

  if (!onSave) return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
      {engine.noticeMessage}
      <Popover placement="left" content={isPreview ? '预览模式下不允许保存' : null}>
        <Button type="primary" onClick={saveLegacy} disabled={isPreview}>保存</Button>
      </Popover>
    </div>
  )

  return (
    <Space>
      {error && <Typography.Text type="danger">{error}</Typography.Text>}
      {saved && !error && <Typography.Text type="success">保存成功</Typography.Text>}
      <Button type="primary" onClick={onSave} loading={saving} disabled={isPreview}>保存</Button>
      {onReturn && <Button onClick={onReturn}>返回业务页面</Button>}
    </Space>
  )
})
