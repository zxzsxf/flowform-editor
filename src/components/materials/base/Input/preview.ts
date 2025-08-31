import { Input as FFInput } from 'flowform-component'
// import { Input as FFInput } from './Input'
import { createBehavior, createResource } from '@designable/core'
import { DnFC } from '@designable/react'
import { createFieldSchema } from '../../common/field'
import schema from './schema'
import { InputLocales, TextAreaLocales } from './locales'
import { getGlobalInfo } from '@/utils/get-global-info'

export const Input: DnFC = FFInput

Input.Behavior = createBehavior(
  {
    name: 'Input',
    extends: ['Field'],
    selector: node => node.props?.['x-component'] === 'Input',
    designerProps: {
      //@ts-ignore
      propsSchema: createFieldSchema(schema),
    },
    designerLocales: InputLocales,
  },
  // {
  //   name: 'Input.Textarea',
  //   extends: ['Field'],
  //   selector: node => node.props?.['x-component'] === 'Input.Textarea',
  //   designerProps: {
  //     propsSchema: createFieldSchema(schema.Textarea),
  //   },
  //   designerLocales: TextAreaLocales,
  // },
)

Input.Resource = createResource(
  {
    icon: 'InputSource',
    title: '输入框',
    elements: [
      {
        componentName: 'Field',
        props: {
          type: 'string',
          title: '输入框',
          'x-decorator': 'FormItem',
          'x-component': 'Input',
        },
      },
    ],
  },
  // {
  //   icon: 'TextAreaSource',
  //   title: '多行文本',
  //   elements: [
  //     {
  //       componentName: 'Field',
  //       props: {
  //         type: 'string',
  //         title: '多行文本',
  //         'x-decorator': 'FormItem',
  //         'x-component': 'Input',
  //       },
  //     },
  //   ],
  // },
)
