import React, { useMemo } from 'react'
import { KeyCode, Shortcut, createDesigner, FormInfo } from '@designable/core'
import { IFormilySchema, transformToSchema, transformToTreeNode } from '@designable/formily-transformer'
import dayjs from 'dayjs'
import { getLocalStorage, setLocalStorage } from '@/utils/storage'
// import { getQuery } from '@/utils/query-params'
import FFDesigner from '../../components/designable/designable'
import { log } from 'console'
// import { useAsyncEffect } from '@/utils/hooks'
// import { queryLocalSchema, querySgsSchema, queryPreviewSchema } from '@/api'
// import { getFormSceneSchemaConfigByParentId } from '@/apis'
// import { saveSchema } from './functions/schema-operation'
// import styles from './index.module.scss'
// import { FilterFocusEvent } from './designable-editor/widgets/filter-provider'
// import msg from '@/utils/msg'
// import { getGlobalInfo } from '@/utils/get-global-info'
// import { parseSafe } from '@/utils/ex-lang'

const LOCAL_CACHE_KEY = 'flow-editor-cache';
// const MOCK_SCHEMA = {
//   type: 'object',
//   properties: {
//     name: {
//       type: 'string',
//       title: '名称',
//     },
//   },
// }
// let interval: number
// const clearInterVal = () => {
//   if (interval) {
//     window.clearInterval(interval)
//   }
// }

// interface CacheObj extends FormInfo {
//   time: number
//   schema: IFormilySchema
// }

// const getSgsSchema = async () => {
//   try {
//     const res = await querySgsSchema()
//     return res.schema
//   } catch (e) {
//     msg.fail(e.msg || e.message || '获取json信息失败，请检查接口')
//   }
//   return null
// }


// const getLocalSchema = async () => {
//   const formCode = getQuery('formCode')
//   try {
//     const res = await queryLocalSchema(formCode)
//     return res.data.data
//   } catch (e) {
//     console.error(e);
//   }
//   return null
// }

// const getBackendSchema = async () => {
//   // TODO: 获取后端schema
//   return null;
// }

const FlowDesigner: React.FC = function () {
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
            handler: async ctx => {
              const engine = ctx.engine
              // TODO: 保存schema
              // saveSchema(engine)
              console.log('saveSchema', engine);
            },
          }),
        ],
      }),
    [],
  )

  // return (
  //   <div>
  //     <div>FlowDesigner</div>
  //   </div>
  // )
  return (
    <div>
      <FFDesigner engine={engine} />
    </div>
  )
}
//   const setEditorData = (data: CacheObj) => {
//     const { easyFormSchema: schema, time, ...formInfo } = data
//     const tree = transformToTreeNode({ schema: schema as any })
//     engine.setCurrentTree(tree)
//     engine.flowformInfo.setFormInfo(formInfo)
//     // engine.flowformInfo.setFormInfo({ ...formInfo, formCode: getQuery('formCode') })
//   }

//   const startAutoSave = () => {
//     if (interval) {
//       window.clearInterval(interval)
//     }
//     interval = window.setInterval(() => {
//       const easyFormSchema = transformToSchema(engine.getCurrentTree()).schema as any
//       const date = new Date()
//       const obj: CacheObj = {
//         time: date.getTime(),
//         ...engine.flowformInfo,
//         easyFormSchema,
//       }
//       setLocalStorage<CacheObj>(LOCAL_CACHE_KEY, obj)
//       engine.setMessage(
//         <>
//           <div name="loading" />
//           自动保存中...
//         </>,
//       )
//       setTimeout(() => {
//         engine.setMessage(
//           <>
//             <div name="check-circle" color="#52c41a" />
//             保存成功, 上次保存时间 {dayjs(date).format('YYYY/MM/DD HH:mm:ss')}
//           </>,
//         )
//       }, 3000)
//     }, 5 * 1000)
//   }

//   useAsyncEffect(async () => {
//     const cache = getLocalStorage<CacheObj>(LOCAL_CACHE_KEY)

//     const queryFormSchema = async () => {
//       const fnMap = {
//         frontEnd: getLocalSchema,
//         sgs: getSgsSchema,
//         backend: getBackendSchema,
//       }
//       const fn = fnMap[getGlobalInfo().scene]
//       const res = await fn()
//       return res
//     }

//     const remoteData = await queryFormSchema()

//     if (isFrontEnd && (!cache || cache?.formCode !== getQuery('formCode') || remoteData.time > cache.time)) {
//       // 缓存无效，直接设置数据
//       setEditorData(remoteData)
//       startAutoSave()
//     }
//     // 缓存有效
//     else if (cache) {
//       // TODO: 加载缓存
//     }
//     return clearInterVal
//   }, [engine])

//   return (
//     <div className={styles.container}>
//       <MDesignable engine={engine} />
//     </div>
//   )
// }

// const FlowDesigner = () => {
//   return <div>FlowDesigner1</div>
// }

export default FlowDesigner;
