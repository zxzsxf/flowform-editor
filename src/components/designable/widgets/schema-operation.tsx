import React from 'react'
import { Engine } from '@designable/core'
import { IFormilySchema, transformToSchema } from '@designable/formily-transformer'
import dayjs from 'dayjs'
import { saveStructure } from '@/api'
import { postFormSceneSchemaConfig } from '@/apis'
import msg from '@/utils/msg'
import { getGlobalInfo } from '@/utils/get-global-info'
import { getQuery } from '@/utils/query-params'
import { saveMC } from '@/utils/lx'

const { isPreview, isBackend } = getGlobalInfo()

// 递归提取schema中所有的reuseForm值作为subSchemaIds
const extractSubSchemaIds = (schema: any): string[] => {
  const subSchemaIds: string[] = []

  const traverse = (obj: any) => {
    if (typeof obj !== 'object' || obj === null) {
      return
    }

    // 检查当前对象是否有reuseForm属性
    if (obj.reuseForm && typeof obj.reuseForm === 'string') {
      subSchemaIds.push(obj.reuseForm)
    }

    // 递归遍历所有属性
    Object.values(obj).forEach(value => {
      traverse(value)
    })
  }

  traverse(schema)

  // 去重并排序
  return [...new Set(subSchemaIds)].sort()
}

export const saveSchemaToLocal = async (schema: IFormilySchema, engine: Engine) => {
  engine.setMessage(<>保存中...</>)

  const formCode = engine.flowformInfo.formCode
  const date = new Date()
  const params = {
    time: date.getTime(),
    ...engine.flowformInfo,
    easyFormSchema: schema,
  }

  const res = await saveStructure(params)
  const { data } = res as any
  if (data.code === 0 && data.data.isSaveSuccess) {
    engine.setMessage(
      <>
        成功保存至项目文件.ef/{formCode}.json, 保存时间 {dayjs(date).format('YYYY/MM/DD HH:mm:ss')}
      </>,
    )
    if (isPreview) {
      if (data.data.lpmResult) {
        engine.flowformInfo.lpmCode = data.data.lpmResult?.data?.lpmCode || ''
      } else {
        msg.warning('保存')
      }
    }
  } else {
    throw res
  }
}

export const saveSchemaToBackend = async (schema: IFormilySchema, engine: Engine) => {
  engine.setMessage(<>保存中...</>)

  // 从URL获取modify-type参数，转换为modifiable
  const modifyType = getQuery('modifyType')
  // create为false，update为true
  // eslint-disable-next-line no-unneeded-ternary
  const editable = modifyType === 'create' ? false : true

  // 按照saveSchemaToLocal的方式构建完整的schema数据
  const formCode = engine.flowformInfo.formCode
  const date = new Date()
  const schemaData = {
    time: date.getTime(),
    ...engine.flowformInfo,
    easyFormSchema: schema,
  }

  // 从schema中提取subSchemaIds
  const subSchemaIds = extractSubSchemaIds(schema)

  try {
    await postFormSceneSchemaConfig({
      editable,
      schemaId: formCode,
      config: JSON.stringify(schemaData),
      subSchemaIds,
    })
    // 保存成功后，删除 query 中的 modifyType 参数，避免下次打开时，还是 create 模式
    if (editable === false) {
      const url = new URL(location.href)
      url.searchParams.delete('modifyType')
      location.href = url.toString()
    }
    engine.setMessage(<>保存成功, 保存时间 {dayjs(date).format('YYYY/MM/DD HH:mm:ss')}</>)
    msg.success('保存成功')
  } catch (e) {
    engine.setMessage(<>保存失败，请检查接口</>)
    msg.failWithError(e, '保存失败，请检查接口')
  }
}

export const saveSchema = async (engine: Engine) => {
  const { schema } = transformToSchema(engine.getCurrentTree())

  if (isBackend) {
    await saveSchemaToBackend(schema as any, engine)
  } else {
    const formCode = engine.flowformInfo.formCode

    if (formCode) {
      saveSchemaToLocal(schema as any, engine)
    } else {
      console.log('no formCode')
    }
  }

  try {
    saveMC()
  } catch (e) {
    engine.setMessage(<>保存失败，请检查接口</>)
  }
}
