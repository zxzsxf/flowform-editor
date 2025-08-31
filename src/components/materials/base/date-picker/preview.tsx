import React from 'react'
import { DatePicker as FFDatePicker } from 'flowform-component'
import { DnFC } from '@designable/react'
import { createBehavior, createResource } from '@designable/core'
import { createFieldSchema } from '../../common/field'
import { disabledDateRule } from './rule'

export const DatePicker: DnFC<any> = FFDatePicker

DatePicker.Behavior = createBehavior(
  {
    name: 'DatePicker',
    extends: ['Field'],
    selector: node => node.props?.['x-component'] === 'DatePicker',
    designerProps: {
      propsSchema: createFieldSchema({
        type: 'object',
        properties: {
          normalProps: {
            type: 'object',
            title: '透传属性',
            'x-decorator': 'FormItem',
            'x-component': 'DatePicker',
            'x-component-props': {

            },
          },
          disabledDateRules: {
            title: '禁用日期规则',
            type: 'string',
            'x-decorator': 'FormItem',
            'x-component': 'Select',
            'x-component-props': {
              mode: 'multiple',
              allowClear: true,
              placeholder: '请选择禁用日期规则',
              options: disabledDateRule,
            },
          },
        },
      }),
    },
    designerLocales: {
      'zh-CN': { title: '日期选择器' },
    },
  },
)

DatePicker.Resource = createResource(
  {
    title: '日期选择器',
    icon: 'DatePickerSource',
    elements: [
      {
        componentName: 'Field',
        props: {
          type: 'string',
          title: '日期',
          'x-decorator': 'FormItem',
          'x-component': 'DatePicker',
        },
      },
    ],
  },
)
