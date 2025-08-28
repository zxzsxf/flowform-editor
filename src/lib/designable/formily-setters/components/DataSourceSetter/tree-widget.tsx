import React from 'react'
import cls from 'classnames'
import { Form } from '@formily/core'
import { usePrefix, useTheme } from '@designable/react'
import { DataSettingPanel } from './DataSettingPanel'
import { TreePanel } from './TreePanel'
import { ITreeDataSource } from './types'
export interface ITreeWidgetProps {
  className?: string
  style?: React.CSSProperties
  allowTree?: boolean
  allowExtendOption?: boolean
  defaultOptionValue?: {
    label: string
    value: any
  }[]
  effects?: (form: Form<any>) => void
  treeDataSource: ITreeDataSource
}

export const TreeWidget: React.FC<ITreeWidgetProps> = props => {
  const {
    className,
    allowTree = true,
    allowExtendOption = true,
    defaultOptionValue,
    effects = () => {},
    treeDataSource,
  } = props
  const theme = useTheme()
  const prefix = usePrefix('data-source-setter')

  return (
    <div className={`${cls(prefix, className)} ${prefix + '-' + theme} ${prefix + '-layout'}`}>
      <div className={`${prefix + '-layout-item left'}`}>
        <TreePanel
          defaultOptionValue={defaultOptionValue}
          allowTree={allowTree}
          treeDataSource={treeDataSource}></TreePanel>
      </div>
      <div className={`${prefix + '-layout-item right'}`}>
        <DataSettingPanel
          allowExtendOption={allowExtendOption}
          treeDataSource={treeDataSource}
          effects={effects}></DataSettingPanel>
      </div>
    </div>
  )
}
