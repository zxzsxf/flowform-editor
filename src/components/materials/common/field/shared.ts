import { ISchema } from '@formily/json-schema'
import { ValidatorSetter } from '@designable/formily-setters/components/ValidatorSetter'
import '@designable/formily-setters/locales/index'
import { merge } from 'lodash'
// import { FormItemSwitcher } from '../../../common/FormItemSwitcher'
// import MDataSourceSetter from '../../../../widgets/m-data-source-setter'
import * as AllSchemas from './schemas'
import { getGlobalInfo } from '@/utils/get-global-info'

const { isSgs } = getGlobalInfo()
interface Options {
  needComponentStyle?: boolean
}
interface ICreateSchemaFunc {
  (component?: ISchema, decorator?: ISchema): ISchema
  (options: Options, component?: ISchema, decorator?: ISchema): ISchema
}
const isOptiontype = (obj: any) => {
  return typeof obj === 'object' && Object.prototype.hasOwnProperty.call(obj, 'needComponentStyle')
}
export const createComponentSchema: ICreateSchemaFunc = (...args: any[]) => {
  let options
  let component
  let decorator
  if (isOptiontype(args[0])) {
    options = args[0]
    component = args[1]
    decorator = args[2]
  } else {
    component = args[0]
    decorator = args[1]
  }
  return {
    'component-group': component && {
      type: 'void',
      'x-component': 'CollapseItem',
      'x-component-props': { defaultExpand: true, type: 'component-group' },
      'x-reactions': {
        fulfill: {
          state: {
            visible: '{{!!$form.values["x-component"]}}',
          },
        },
      },
      properties: {
        'x-component-props': component,
      },
    },
    'decorator-group': decorator && {
      type: 'void',
      'x-component': 'CollapseItem',
      'x-component-props': { defaultExpand: false, type: 'decorator-group' },
      'x-reactions': {
        fulfill: {
          state: {
            visible: '{{!!$form.values["x-decorator"]}}',
          },
        },
      },
      properties: {
        'x-decorator-props': decorator,
      },
    },
    'component-style-group': (!options || options?.needComponentStyle) && {
      type: 'void',
      'x-component': 'CollapseItem',
      'x-component-props': { defaultExpand: false, type: 'component-style-group' },
      'x-reactions': {
        fulfill: {
          state: {
            visible: '{{!!$form.values["x-component"]}}',
          },
        },
      },
      properties: {
        'x-component-props.style': AllSchemas.CSSStyle,
      },
    },
    'decorator-style-group': decorator && {
      type: 'void',
      'x-component': 'CollapseItem',
      'x-component-props': { defaultExpand: false, type: 'decorator-style-group' },
      'x-reactions': {
        fulfill: {
          state: {
            visible: '{{!!$form.values["x-decorator"]}}',
          },
        },
      },
      properties: {
        'x-decorator-props.style': AllSchemas.CSSStyle,
      },
    },
  }
}
export const createFieldSchemaWithoutStyle = (component?: ISchema, decorator: ISchema = AllSchemas.FormItem) => {
  return {
    type: 'object',
    // @ts-ignore
    properties: {
      'field-group': {
        type: 'void',
        'x-component': 'CollapseItem',
        'x-component-props': { defaultExpand: true, type: 'field-group' },
        properties: {
          name: {
            type: 'string',
            'x-decorator': 'FormItem',
            'x-component': 'Input',
            'x-component-props': {
              disabled: isSgs,
            },
          },
          title: {
            type: 'string',
            'x-decorator': 'FormItem',
            'x-component': 'Input',
          },
          description: {
            type: 'string',
            'x-decorator': 'FormItem',
            'x-component': 'Input.TextArea',
          },
          'x-display': {
            type: 'string',
            enum: ['visible', 'none', 'hidden', ''],
            'x-decorator': 'FormItem',
            'x-component': 'Select',
            'x-component-props': {
              defaultValue: 'visible',
            },
          },
          'x-pattern': {
            type: 'string',
            enum: ['editable', 'disabled', 'readOnly', 'readPretty', ''],
            'x-decorator': 'FormItem',
            'x-component': 'Select',
            'x-component-props': {
              defaultValue: 'editable',
            },
          },
          default: {
            'x-decorator': 'FormItem',
            'x-component': 'ValueInput',
          },
          // enum: {
          //   'x-decorator': 'FormItem',
          //   'x-component': MDataSourceSetter,
          // },
          'x-validator': {
            type: 'array',
            'x-component': ValidatorSetter,
          },
          required: {
            type: 'boolean',
            'x-decorator': 'FormItem',
            'x-component': 'Switch',
          },
        },
      },
      ...createComponentSchema({ needComponentStyle: false }, component, decorator),
    },
  }
}

export const createFieldSchema = (component?: ISchema, decorator: ISchema = AllSchemas.FormItem): ISchema => {
  return {
    type: 'object',
    // @ts-ignore
    properties: {
      'field-group': {
        type: 'void',
        'x-component': 'CollapseItem',
        'x-component-props': { defaultExpand: true, type: 'field-group' },
        properties: {
          name: {
            type: 'string',
            'x-decorator': 'FormItem',
            'x-component': 'Input',
            'x-component-props': {
              disabled: isSgs,
            },
          },
          title: {
            type: 'string',
            'x-decorator': 'FormItem',
            'x-component': 'Input',
          },
          description: {
            type: 'string',
            'x-decorator': 'FormItem',
            'x-component': 'Input.TextArea',
          },
          'x-display': {
            type: 'string',
            enum: ['visible', 'none', 'hidden', ''],
            'x-decorator': 'FormItem',
            'x-component': 'Select',
            'x-component-props': {
              defaultValue: 'visible',
            },
          },
          'x-pattern': {
            type: 'string',
            enum: ['editable', 'disabled', 'readOnly', 'readPretty', ''],
            'x-decorator': 'FormItem',
            'x-component': 'Select',
            'x-component-props': {
              defaultValue: 'editable',
            },
          },
          default: {
            'x-decorator': 'FormItem',
            'x-component': 'ValueInput',
          },
          // enum: {
          //   'x-decorator': 'FormItem',
          //   'x-component': MDataSourceSetter,
          // },
          'x-validator': {
            type: 'array',
            'x-component': ValidatorSetter,
          },
          required: {
            type: 'boolean',
            'x-decorator': 'FormItem',
            'x-component': 'Switch',
          },
        },
      },
      ...createComponentSchema(component, decorator),
    },
  }
}

export const createVoidFieldSchema = (component?: ISchema, decorator: ISchema = AllSchemas.FormItem) => {
  return {
    type: 'object',
    properties: {
      'field-group': {
        type: 'void',
        'x-component': 'CollapseItem',
        'x-component-props': { type: 'field-group' },
        properties: {
          name: {
            type: 'string',
            'x-decorator': 'FormItem',
            'x-component': 'Input',
            'x-component-props': {
              disabled: isSgs,
            },
          },
          title: {
            type: 'string',
            'x-decorator': 'FormItem',
            'x-component': 'Input',
            'x-reactions': {
              fulfill: {
                state: {
                  hidden: '{{$form.values["x-decorator"] !== "FormItem"}}',
                },
              },
            },
          },
          description: {
            type: 'string',
            'x-decorator': 'FormItem',
            'x-component': 'Input.TextArea',
            'x-reactions': {
              fulfill: {
                state: {
                  hidden: '{{$form.values["x-decorator"] !== "FormItem"}}',
                },
              },
            },
          },
          'x-display': {
            type: 'string',
            enum: ['visible', 'none', 'hidden', ''],
            'x-decorator': 'FormItem',
            'x-component': 'Select',
            'x-component-props': {
              defaultValue: 'visible',
            },
          },
          'x-pattern': {
            type: 'string',
            enum: ['editable', 'disabled', 'readOnly', 'readPretty', ''],
            'x-decorator': 'FormItem',
            'x-component': 'Select',
            'x-component-props': {
              defaultValue: 'editable',
            },
          },
          // 'x-decorator': {
          //   type: 'string',
          //   'x-decorator': 'FormItem',
          //   'x-component': FormItemSwitcher,
          // },
        },
      },
      ...createComponentSchema(component, decorator),
    },
  }
}
