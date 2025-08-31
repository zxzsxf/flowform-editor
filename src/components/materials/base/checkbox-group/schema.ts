export default {
  type: 'object',
  properties: {
    layout: {
      type: 'string',
      default: 'horizontal',
      'x-component': 'Radio.Group',
      'x-decorator': 'FormItem',
      enum: ['horizontal', 'vertical'],
    },
    descLayout: {
      type: 'string',
      default: 'nextline',
      'x-component': 'Radio.Group',
      'x-decorator': 'FormItem',
      enum: ['sameline', 'nextline'],
    },
    allowSelectAll: {
      type: 'boolean',
      'x-component': 'Switch',
      'x-decorator': 'FormItem',
    },
    selectAllText: {
      type: 'string',
      default: '全选',
      'x-component': 'Input',
      'x-decorator': 'FormItem',
    },
  },
}
