import React, { useState } from 'react'
import { useField, observer } from '@formily/react'
import { usePrefix, IconWidget, useCurrentNode, useWorkbench } from '@designable/react'
import cls from 'classnames'
import './styles.less'

export interface ICollapseItemProps {
  className?: string
  style?: React.CSSProperties
  defaultExpand?: boolean
  type: string
}

const useNodeId = () => {
  const workbench = useWorkbench()
  const currentWorkspace = workbench?.activeWorkspace || workbench?.currentWorkspace
  const currentWorkspaceId = currentWorkspace?.id
  const node = useCurrentNode(currentWorkspaceId)

  return node?.id
}

export const CollapseItem: React.FC<ICollapseItemProps> = observer(props => {
  const prefix = usePrefix('collapse-item')
  const field = useField()
  const nodeId = useNodeId()
  const key = `collapse-state-${nodeId}-${props.type}`
  // 记忆化展开收起 (如果在localStorage中有值则优先使用, 无值再去取props.defaultExpand)
  const [expand, setExpand] = useState(!!(localStorage.getItem(key) ?? props.defaultExpand))

  return (
    <div className={cls(prefix, props.className, { expand })} style={props.style}>
      <div
        className={prefix + '-header'}
        onClick={e => {
          e.stopPropagation()
          e.preventDefault()
          setExpand(!expand)
          if (!expand) {
            localStorage.setItem(key, 'expand')
          } else {
            localStorage.setItem(key, '')
          }
        }}>
        <div className={prefix + '-header-expand'}>
          <IconWidget infer="Expand" size={10} />
        </div>
        <div className={prefix + '-header-content'}>{field.title}</div>
      </div>
      <div className={prefix + '-content'}>{props.children}</div>
    </div>
  )
})
