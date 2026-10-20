import React, { useMemo } from 'react'
import { Card as AntCard } from 'antd'
import { createForm } from '@formily/core'
import { Form as FormilyForm, FormItem, Input as FormilyInput, Switch as FormilySwitch } from '@formily/antd'
import { createBehavior, createResource } from '@designable/core'
import { DnFC } from '@designable/react'
import { Field } from '@/components/materials/common/field/preview'

const setting = (type: string, title: string, component = 'Input') => ({
  type,
  title,
  'x-decorator': 'FormItem',
  'x-component': component,
})

// Management materials have their own behaviors; legacy/project materials stay unchanged.
const createControl = (
  name: string,
  component: React.ComponentType<any>,
  type: string,
  properties: Record<string, any>,
  container = false,
): DnFC => {
  const Control: DnFC = (props: React.PropsWithChildren<Record<string, any>>) =>
    React.createElement(component, props, props.children)
  Control.Behavior = createBehavior({
    name,
    extends: ['Field'],
    selector: node => node.props?.['x-component'] === name,
    designerProps: {
      droppable: container,
      propsSchema: {
        type: 'object',
        properties: {
          name: setting('string', '字段标识'),
          title: setting('string', '标题'),
          ...(!container ? { required: setting('boolean', '必填', 'Switch') } : {}),
          'x-component-props': { type: 'object', properties },
        },
      },
    },
    designerLocales: { 'zh-CN': { title: name === 'Card' ? '卡片' : name === 'Switch' ? '开关' : '输入框' } },
  })
  Control.Resource = createResource({
    icon: container ? 'CardSource' : name === 'Switch' ? 'SwitchSource' : 'InputSource',
    title: name === 'Card' ? '卡片' : name === 'Switch' ? '开关' : '输入框',
    elements: [
      {
        componentName: 'Field',
        props: {
          type,
          title: name === 'Card' ? '卡片' : name === 'Switch' ? '开关' : '输入框',
          'x-component': name,
          ...(!container ? { 'x-decorator': 'FormItem' } : {}),
        },
      },
    ],
  })
  return Control
}

const Input = createControl('Input', FormilyInput, 'string', {
  placeholder: setting('string', '占位提示'),
  disabled: setting('boolean', '禁用', 'Switch'),
})
const Card = createControl(
  'Card',
  AntCard,
  'void',
  {
    title: setting('string', '卡片标题'),
  },
  true,
)
const Switch = createControl('Switch', FormilySwitch, 'boolean', {
  disabled: setting('boolean', '禁用', 'Switch'),
})

const Form: DnFC = (props: React.PropsWithChildren<Record<string, any>>) => {
  const form = useMemo(() => createForm({ designable: true }), [])
  return (
    <FormilyForm {...props} form={form}>
      {props.children}
    </FormilyForm>
  )
}
Form.Behavior = createBehavior({
  name: 'Form',
  selector: node => node.componentName === 'Form',
  designerProps: {
    droppable: true,
    draggable: false,
    deletable: false,
    cloneable: false,
    propsSchema: { type: 'object', properties: {} },
  },
})

export const manageMaterials = { Form, Field, FormItem, Input, Card, Switch }
export const manageResources = (kind: 'templates' | 'component-configs') => [
  {
    title: '基础',
    sources: kind === 'templates' ? [Input, Card] : [Input, Switch],
  },
]
