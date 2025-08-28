import React, { useState } from 'react'
import { Field as FieldType } from '@formily/core'
import { useField, observer, useFieldSchema } from '@formily/react'
import { Dropdown, Menu as AntdMenu } from 'antd'
// import msg from '@/utils/msg'
import { getGlobalInfo } from '@/utils/get-global-info'

const { isSgs } = getGlobalInfo()
export interface FormItemProps {
  className?: string
  style?: React.CSSProperties
}

const resetField = (field: FieldType) => {
  if (field.displayName !== 'VoidField') {
    field.reset()
  } else {
    field.form.query(field.address.entire + '.*').forEach(resetField as any)
  }
}
const Menu = () => {
  const field = useField() as FieldType
  return (
    <div style={{ width: 200, marginTop: 5, background: 'white', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)' }}>
      <div style={{ padding: '0 10px' }}>{field.path.entire}</div>
      <AntdMenu
        style={{ boxShadow: 'none' }}
        items={[
          {
            key: '1',
            label: '重置字段',
            onClick: () => {
              resetField(field)
              // msg.success('清空成功')
            },
          },
        ]}
      />
    </div>
  )
}
export const clearFieldPopupWrapper = (Component: React.FC) =>
  observer(props => {
    const [menuVisible, setMenuVisible] = useState(false)

    const handleClick = (e: any) => {
      e.nativeEvent.preventDefault()

      // sgs模式下不允许清空字段
      if (isSgs) {
        return
      }

      if (menuVisible) {
        setMenuVisible(false)
        return
      }
      setMenuVisible(true)
    }

    return (
      // <>
      <div onContextMenu={handleClick}>
        <Dropdown
          overlay={<Menu />}
          placement="bottomLeft"
          visible={menuVisible}
          autoFocus
          onVisibleChange={() => {
            setMenuVisible(false)
          }}>
          <Component {...props}></Component>
        </Dropdown>
      </div>
    )
  })
