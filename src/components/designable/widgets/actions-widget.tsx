import React from 'react'
import { Engine } from '@designable/core'
import { transformToSchema } from '@designable/formily-transformer'
import { Button, Popover } from 'antd'
import { useflowformInfo } from '@designable/react'
import { observer } from '@formily/reactive-react'
import { saveStructure } from '@/api'
import { getQuery } from '@/utils/query-params'
import { getGlobalInfo } from '@/utils/get-global-info'

interface ActionsWidgetProps {
  engine: Engine
}

export const ActionsWidget = observer(({ engine }: ActionsWidgetProps) => {
  const { isPreview, scene } = getGlobalInfo()
  const formCode = getQuery('formCode')
  const flowformInfo = useflowformInfo()

  const saveSchemaToLocal = async () => {
    try {
      const { schema } = transformToSchema(engine.getCurrentTree())
      const res = await saveStructure({
        formCode,
        // ...flowformInfo?.info,
        flowformSchema: schema,
        time: new Date().getTime(),
      })
      if (res.data.code === 0 && res.data.data.isSaveSuccess) {
        console.log('保存成功');
      } else {
        throw res
      }
    } catch (e) {
      console.error('保存失败', e);
    }
  }

  const handleSave = () => {
    switch (scene) {
      case 'frontEnd':
        saveSchemaToLocal()
        return
      default:
        break
    }
  }

  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
      {engine.noticeMessage}
      <Popover placement="left" content={isPreview ? '预览模式下不允许保存' : null}>
        <Button type="primary" onClick={handleSave} disabled={isPreview}>
          保存
        </Button>
      </Popover>
    </div>
  )
})
