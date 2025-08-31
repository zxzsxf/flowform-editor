import React from 'react'
import { Select as FFSelect } from 'flowform-component'
import { createBehavior, createResource } from '@designable/core'
import { DnFC } from '@designable/react'
import { createFieldSchema } from '../../common/field'
import schema from './schema'
import locales from './locales'

export const Select: DnFC = FFSelect as any

Select.Behavior = createBehavior({
  name: 'Select',
  extends: ['Field'],
  selector: node => node.props?.['x-component'] === 'Select',
  designerProps: {
    propsSchema: createFieldSchema(schema),
  },
  designerLocales: locales,
})

Select.Resource = createResource({
  icon: 'SelectSource',
  elements: [
    {
      componentName: 'Field',
      props: {
        type: 'string | number | array',
        title: '下拉选框',
        'x-decorator': 'FormItem',
        'x-component': 'Select',
        enum: [
          { value: 1, label: 'Banana' },
          { value: 2, label: 'Watermelon' },
          { value: 3, label: 'Strawberry' },
          { value: 4, label: 'Orange' },
          { value: 5, label: 'Pear' },
          { value: 6, label: 'Peach' },
        ],
      },
    },
  ],
})
