export const TextAreaLocales = {
  'zh-CN': {
    title: '多行输入',
    settings: {
      'x-component-props': {
        maxLength: '最大长度',
        autoSize: '自适应高度',
        resize: {
          title: '可调整尺寸',
          dataSource: ['不可调', '宽高可调', '仅宽可调', '仅高可调'],
        },
        rows: '文本高度',
        cols: '文本宽度',
        statistics: '展示字数统计',
      },
    },
  },
}
export const InputLocales = {
  'zh-CN': {
    title: '输入框',
    settings: {
      'x-component-props': {
        size: {
          title: '尺寸',
          dataSource: ['迷你', '小', '普通', '大'],
        },
        styleType: {
          title: '输入框样式',
          dataSource: ['默认', '线形', '纯文字'],
        },
        inputStatus: {
          title: '输入框状态',
          dataSource: ['正常', '成功', '失败'],
        },
        message: '(失败)信息',
        preAppend: '前缀文字',
        afterAppend: '后缀文字',
        maxLength: {
          title: '最大输入长度',
          tooltip: '设置文本域最大展示字符数',
        },
        chineseLength: {
          title: '中文占位字符',
        },
      },
    },
  },
}
