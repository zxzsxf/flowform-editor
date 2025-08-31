import React from 'react'
import { createBehavior, createResource } from '@designable/core'
import { DnFC } from '@designable/react'
import { InputNumber as EFInputNumber } from 'flowform-component'
import { createFieldSchema } from '../../common/field'
import schema from './schema'
import locales from './locales'

export const InputNumber: DnFC<React.ComponentProps<typeof EFInputNumber>> = EFInputNumber as any

InputNumber.Behavior = createBehavior({
  name: 'InputNumber',
  extends: ['Field'],
  selector: node => node.props?.['x-component'] === 'InputNumber',
  designerProps: {
    propsSchema: createFieldSchema(schema),
  },
  designerLocales: locales,
})

InputNumber.Resource = createResource({
  icon: 'NumberPickerSource',
  title: '数字输入',
  elements: [
    {
      componentName: 'Field',
      props: {
        type: 'number',
        title: '输入框',
        'x-decorator': 'FormItem',
        'x-component': 'InputNumber',
      },
    },
  ],
})
