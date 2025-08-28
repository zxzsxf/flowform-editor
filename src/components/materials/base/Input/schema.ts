import { ISchema } from '@formily/react'
import { merge, cloneDeep } from 'lodash'
import { getGlobalInfo } from '@/utils/get-global-info'

const { isSgs } = getGlobalInfo()

export const InputSchema: ISchema & { Textarea?: ISchema } = {
  type: 'object',
  properties: {
    allowClear: {
      type: 'boolean',
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
    placeholder: {
      type: 'string',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
    },
    bordered: {
      type: 'boolean',
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
    size: {
      type: 'string',
      default: 'normal',
      enum: ['mini', 'small', 'normal', 'large'],
      'x-decorator': 'FormItem',
      'x-component': 'Select',
    },
    styleType: {
      type: 'string',
      default: '',
      enum: ['', 'line', 'plaintext'],
      'x-decorator': 'FormItem',
      'x-component': 'Select',
    },
    inputStatus: {
      type: 'string',
      default: 'normal',
      enum: ['normal', 'success', 'error'],
      'x-decorator': 'FormItem',
      'x-component': 'Select',
    },
    message: {
      type: 'string',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
    },
    preAppend: {
      type: 'string',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
    },
    afterAppend: {
      type: 'string',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
    },
    maxLength: {
      type: 'number',
      'x-decorator': 'FormItem',
      'x-component': 'NumberPicker',
    },
    chineseLength: {
      type: 'number',
      default: 1,
      'x-decorator': 'FormItem',
      'x-component': 'NumberPicker',
    },
  },
}

InputSchema.Textarea = {
  type: 'object',
  properties: {
    maxLength: {
      type: 'number',
      'x-decorator': 'FormItem',
      'x-component': 'NumberPicker',
    },
    chineseLength: {
      type: 'number',
      default: 1,
      'x-decorator': 'FormItem',
      'x-component': 'NumberPicker',
    },
    placeholder: {
      type: 'string',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
    },
    resize: {
      type: 'string',
      default: 'both',
      enum: ['none', 'both', 'horizontal', 'vertical'],
      'x-decorator': 'FormItem',
      'x-component': 'Select',
    },
    rows: {
      type: 'number',
      'x-decorator': 'FormItem',
      'x-component': 'NumberPicker',
    },
    cols: {
      type: 'number',
      'x-decorator': 'FormItem',
      'x-component': 'NumberPicker',
    },
    autoSize: {
      type: 'boolean',
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
    statistics: {
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
  },
}

// Input组件和Textarea组件在sgs场景下，需要添加一些额外的参数，用merge提前处理
const sgsInputSchema = merge(cloneDeep(InputSchema), {
  type: 'object',
  properties: {
    maxLength: {
      type: 'number',
      default: 512,
    },
  },
  Textarea: {
    properties: {
      maxLength: {
        default: 512,
      },
      statistics: {
        default: true,
      },
    },
  },
} as ISchema)

export default isSgs ? sgsInputSchema : InputSchema
