import { ISchema } from '@formily/react'

export const Selector: ISchema = {
  type: 'object',
  properties: {
    placeholder: {
      type: 'string',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
    },
    size: {
      type: 'string',
      default: 'normal',
      enum: ['normal', 'small', 'large', 'mini'],
      'x-decorator': 'FormItem',
      'x-component': 'Select',
    },
    inputType: {
      type: 'string',
      default: '',
      enum: ['', 'line', 'plaintext'],
      'x-decorator': 'FormItem',
      'x-component': 'Select',
    },
    status: {
      type: 'string',
      enum: ['normal', 'success', 'error'],
      'x-decorator': 'FormItem',
      'x-component': 'Select',
    },
    filterable: {
      type: 'boolean',
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
    maxTag: {
      type: 'number',
      'x-decorator': 'FormItem',
      'x-component': 'NumberPicker',
    },
    tags: {
      type: 'boolean',
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
    grouped: {
      type: 'boolean',
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
    rawOption: {
      type: 'boolean',
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
    clearable: {
      type: 'boolean',
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
    suffixIcon: {
      type: 'string',
      default: 'chevron-down',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
    },
    prefixIcon: {
      type: 'string',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
    },
    notFoundContent: {
      type: 'string',
      'x-decorator': 'FormItem',
      'x-component': 'Input',
    },
    showSelectIcon: {
      type: 'boolean',
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
    checkable: {
      type: 'boolean',
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
    zIndex: {
      type: 'number',
      'x-decorator': 'FormItem',
      'x-component': 'NumberPicker',
    },
    showArrow: {
      default: true,
      type: 'boolean',
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
    disablePortal: {
      type: 'boolean',
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
    popupWidth: {
      type: 'number',
      'x-decorator': 'FormItem',
      'x-component': 'NumberPicker',
    },
    placement: {
      type: 'string',
      default: 'bottomLeft',
      enum: [
        'topLeft',
        'topRight',
        'bottomLeft',
        'bottomRight',
        'top',
        'right',
        'rightTop',
        'rightBottom',
        'bottom',
        'left',
        'leftTop',
        'leftBottom',
      ],
      'x-decorator': 'FormItem',
      'x-component': 'Select',
    },
    flip: {
      type: 'boolean',
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
    isEnterSelect: {
      type: 'boolean',
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
    multiple: {
      type: 'boolean',
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
  },
}

export default Selector
