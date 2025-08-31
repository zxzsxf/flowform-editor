export default {
  'zh-CN': {
    title: '选择框',
    settings: {
      'x-component-props': {
        size: {
          title: '选择框尺寸',
          dataSource: ['普通', '小', '大', '迷你'],
        },
        inputType: '选择框类型',
        status: {
          title: '状态',
          dataSource: ['正常', '成功', '错误'],
        },
        filterable: {
          title: '启用前端搜索',
          tooltip: '默认按照文案+值搜索',
        },
        maxTag: '最多显示多少个 tag (仅限多选使用)',
        tags: {
          title: '开启标签生成',
          tooltip: '随意输入回车生成选项',
        },
        grouped: '分组展示',
        rawOption: '返回原始Option对象',
        clearable: '是否可清除',
        suffixIcon: '选择框后缀图标',
        prefixIcon: '选择框前缀图标',
        notFoundContent: '空选项文案',
        showSelectIcon: '显示选项选中对号图标',
        checkable: '启用多选复选样式',
        zIndex: '选择弹框的 zIndex',
        showArrow: '显示下拉箭头',
        disablePortal: {
          title: '禁用 portal 创建',
          tooltip: '禁用后，选择弹框创建在当前 DOM, 不用通过 portal 创建	',
        },
        popupWidth: '弹框宽度',
        placement: {
          title: '下拉框位置',
          dataSource: ['左上', '右上', '左下', '右下', '上', '右', '右上', '右下', '下', '左', '左上', '左下'],
        },
        flip: '重叠自动切换方向',
        isEnterSelect: '回车选中',
        multiple: '是否开启多选',
      },
    },
  },
}
