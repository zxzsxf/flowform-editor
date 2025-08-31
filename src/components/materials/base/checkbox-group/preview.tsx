import React from 'react'
import { CheckboxGroup as FFCheckboxGroup } from 'flowform-component'
import { createBehavior, createResource } from '@designable/core'
import { DnFC } from '@designable/react'
import { createFieldSchema } from '../../common/field'
import locales from './locales'
import schema from './schema'

export const CheckboxGroup: DnFC<React.ComponentProps<typeof FFCheckboxGroup>> = FFCheckboxGroup

CheckboxGroup.Behavior = createBehavior({
  name: 'CheckboxGroup',
  extends: ['Field'],
  selector: node => node.props?.['x-component'] === 'CheckboxGroup',
  designerProps: {
    propsSchema: createFieldSchema(schema),
  },
  designerLocales: locales,
})

CheckboxGroup.Resource = createResource({
  icon: 'CheckboxGroupSource',
  elements: [
    {
      componentName: 'Field',
      props: {
        type: 'array',
        title: '复选框组',
        'x-decorator': 'FormItem',
        'x-component': 'CheckboxGroup',
        enum: [
          { label: '选项1', value: 1 },
          { label: '选项2', value: 2 },
        ],
      },
    },
  ],
})
