import { ISchema } from '@formily/react'

export const Checkbox: ISchema = {
  type: 'object',
  properties: {
    label: {
      type: 'string',
      title: '复选框文案',
      'x-component': 'Input',
      'x-decorator': 'FormItem',
      default: '我是复选框文案',
    },
    desc: {
      type: 'string',
      title: '复选框文案说明',
      'x-component': 'Input',
      'x-decorator': 'FormItem',
      default: '我是复选框文案说明',
    },
  },
}
export default Checkbox
