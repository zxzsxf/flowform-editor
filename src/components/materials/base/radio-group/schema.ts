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
  },
}
