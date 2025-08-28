import React, { useMemo } from 'react'
import { createForm } from '@formily/core'
import { IRemoteSource } from './types'
import { ArrayItems, Input, Form, FormItem, Select } from '@formily/antd'
import { createSchemaField } from '@formily/react'
import { ValueInput } from '@designable/react-settings-form'

import { CodeInput } from '@/pages/ef-editor/designable-editor/widgets/code-input'
import { JSONInput } from '@/pages/ef-editor/designable-editor/widgets/json-input'

export interface IRemoteDataSourceConfigProps {
  remoteDataSourceConfig: IRemoteSource
}

const SchemaField = createSchemaField({
  components: {
    FormItem,
    Input,
    ArrayItems,
    ValueInput,
    Select,
  },
})

const modeMap = {
  test: {
    mode: 'custom',
    params: '{}',
    method: 'POST',
    pattern: 'data[0].result',
    debounceTime: '100000',
    errMsg: '请求失败test',
    path: 'test.url',
  },
}

const schema = {
  type: 'object',
  properties: {
    // mode: {
    //   type: 'string',
    //   default: 'custom',
    //   title: '数据源',
    //   enum: [
    //     {
    //       label: '自定义',
    //       value: 'custom',
    //     },
    //     {
    //       label: '测试数据源',
    //       value: 'test',
    //     },
    //   ],
    //   'x-decorator': 'FormItem',
    //   'x-component': 'Select',
    // },
    path: {
      type: 'string',
      'x-decorator': 'FormItem',
      'x-decorator-props': {
        label: '请求URL',
      },
      'x-component': 'Input',
      'x-component-props': {
        placeholder: '请输入请求url',
      },
    },
    fixedParams: {
      type: 'string',
      default: '{}',
      title: 'params',
      description: '接口请求的固定参数',
      'x-decorator': 'FormItem',
      'x-component': JSONInput,
    },
    method: {
      type: 'string',
      default: 'GET',
      'x-decorator-props': {
        label: '请求方法',
      },
      enum: ['GET', 'POST'],
      'x-decorator': 'FormItem',
      'x-component': 'Select',
    },
    pattern: {
      type: 'string',
      default: 'data',
      'x-decorator-props': {
        label: 'res数组字段',
      },
      description: '可使用Formily的FormPath路径格式',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
      'x-component-props': {
        placeholder: '请输入res中取值数组的字段',
      },
    },
    debounceTime: {
      type: 'number',
      default: 0,
      'x-decorator-props': {
        label: '防抖时间',
      },
      'x-display': 'hidden',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
      'x-component-props': {
        placeholder: '请输入防抖时间',
      },
    },
    errMsg: {
      type: 'string',
      default: '请求失败',
      'x-decorator-props': {
        label: '接口报错信息',
      },
      'x-decorator': 'FormItem',
      'x-component': 'Input',
      'x-component-props': {
        placeholder: '请输入接口报错信息',
      },
    },
    // 数组加工
    arrayProcess: {
      type: 'string',
      title: '数组加工函数',
      description: '参数为用【res数组字段】取到的数组，返回值直接赋值给field.dataSource',
      'x-decorator': 'FormItem',
      'x-component': CodeInput,
    },
  },
}

export const RemoteSourceWidget: React.FC<IRemoteDataSourceConfigProps> = props => {
  const { remoteDataSourceConfig } = props

  const form = useMemo(
    () =>
      createForm({
        values: remoteDataSourceConfig,
      }),
    [remoteDataSourceConfig],
  )
  return (
    <div>
      <Form form={form} labelWidth={200} wrapperWidth={400}>
        <SchemaField schema={schema}></SchemaField>
      </Form>
    </div>
  )
}
