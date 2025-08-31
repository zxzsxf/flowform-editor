import React from 'react'
import { RadioGroup as FFRadioGroup } from 'flowform-component'
import { createBehavior, createResource } from '@designable/core'
import { DnFC } from '@designable/react'
import { createFieldSchema } from '../../common/field'
import locales from './locales'
import schema from './schema'

export const RadioGroup: DnFC<React.ComponentProps<typeof FFRadioGroup>> = FFRadioGroup

RadioGroup.Behavior = createBehavior({
  name: 'RadioGroup',
  extends: ['Field'],
  selector: node => node.props?.['x-component'] === 'RadioGroup',
  designerProps: {
    propsSchema: createFieldSchema(schema),
  },
  designerLocales: locales,
})

RadioGroup.Resource = createResource({
  icon: 'RadioGroupSource',
  elements: [
    {
      componentName: 'Field',
      props: {
        type: 'string | number',
        title: '单选框组',
        'x-decorator': 'FormItem',
        'x-component': 'RadioGroup',
        enum: [
          { label: '选项1', value: 1, desc: '选项1desc' },
          { label: '选项2', value: 2, desc: '选项2desc' },
        ],
      },
    },
  ],
})
