import React from 'react'
import { Checkbox as FFCheckbox } from 'flowform-component'
import { createBehavior, createResource } from '@designable/core'
import { DnFC } from '@designable/react'
import { createFieldSchema } from '../../common/field'
import schema from './schema'
import locales from './locales'

export const Checkbox: DnFC<React.ComponentProps<typeof FFCheckbox>> = FFCheckbox
Checkbox.Behavior = createBehavior({
  name: 'Checkbox',
  extends: ['Field'],
  selector: node => node.props?.['x-component'] === 'Checkbox',
  designerProps: {
    propsSchema: createFieldSchema(schema),
  },
  designerLocales: locales,
})

Checkbox.Resource = createResource({
  icon: 'CheckboxGroupSource',
  elements: [
    {
      componentName: 'Field',
      props: {
        type: 'boolean',
        title: '复选框',
        'x-decorator': 'FormItem',
        'x-component': 'Checkbox',
      },
    },
  ],
})
