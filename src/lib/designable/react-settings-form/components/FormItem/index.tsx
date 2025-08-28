import React from 'react'
import { FormItem as AntdFormItem } from '@formily/antd'
import { clearFieldPopupWrapper } from '../../shared/clear-field-popup-wrapper'

export interface FormItemProps {
  className?: string
  style?: React.CSSProperties
}

export const FormItem: React.FC<FormItemProps> = clearFieldPopupWrapper(AntdFormItem)
