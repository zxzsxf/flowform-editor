import React, { Fragment, useMemo, useState } from 'react'
import { Modal, Button, Tabs } from 'antd'
import { observable } from '@formily/reactive'
import { observer } from '@formily/reactive-react'
import { cloneDeep } from 'lodash'
import { TextWidget, useCurrentNode } from '@designable/react'
import { transformDataToValue, transformValueToData } from './shared'
import { IDataSourceItem, ITreeDataSource } from './types'
import './styles.less'
import { TreeWidget } from './tree-widget'
import { RemoteSourceWidget } from './remote-source-widget'
import { useForm } from '@formily/react'

interface IDataSourceSetterProps {
  onChange: (dataSource: IDataSourceItem[]) => void
  value: IDataSourceItem[]
}

type DataSourceType = 'local' | 'remote'

export const DataSourceSetter: React.FC<IDataSourceSetterProps> = observer(props => {
  const { value = [], onChange } = props
  const [modalVisible, setModalVisible] = useState(false)
  const node = useCurrentNode()
  console.log('node', node)
  const hasRemoteDataSource = node?.designerProps?.hasRemoteDataSource
  const form = useForm()

  const dataSourceType = (form.getValuesIn('x-data.dataSourceType') || 'local') as DataSourceType

  const remoteDataSourceConfig = useMemo(
    // cloneDeep 避免修改原始数据
    () => observable(cloneDeep(form.getValuesIn('x-data.remoteDataSourceConfig') || {})),
    [value, modalVisible],
  )

  const treeDataSource: ITreeDataSource = useMemo(
    () =>
      observable({
        dataSource: transformValueToData(value),
        selectedKey: '',
      }),
    [value, modalVisible],
  )

  const [activeKey, setActiveKey] = useState(dataSourceType)

  const openModal = () => setModalVisible(true)
  const closeModal = () => {
    setModalVisible(false)
    // 关闭弹窗时，如果是用固定数据源，则删除远程数据源配置，减少json中多余的重复字段
    if (dataSourceType === 'local') {
      form.deleteValuesIn('x-data.remoteDataSourceConfig')
    } else if (dataSourceType === 'remote') {
      form.deleteValuesIn('enum')
    }
  }

  const handleTabClick = (key: DataSourceType) => {
    setActiveKey(key)
    form.setValuesIn('x-data.dataSourceType', key)
  }

  const onOk = () => {
    if (activeKey === 'local') {
      onChange(transformDataToValue(treeDataSource.dataSource))
    } else {
      form.setValuesIn('x-data.remoteDataSourceConfig', remoteDataSourceConfig)
    }
    closeModal()
  }

  return (
    <Fragment>
      <Button block onClick={openModal}>
        <TextWidget token="SettingComponents.DataSourceSetter.configureDataSource" />
      </Button>
      <Modal
        title={<TextWidget token="SettingComponents.DataSourceSetter.configureDataSource" />}
        width="65%"
        bodyStyle={{ padding: 10 }}
        transitionName=""
        maskTransitionName=""
        visible={modalVisible}
        onCancel={closeModal}
        onOk={onOk}>
        <Tabs
          style={{ padding: '0 14px' }}
          defaultActiveKey="local"
          activeKey={activeKey}
          onTabClick={handleTabClick as any}>
          <Tabs.TabPane tab="固定数据源" key="local">
            <TreeWidget {...props} treeDataSource={treeDataSource} />
          </Tabs.TabPane>
          <Tabs.TabPane tab="远程数据源" key="remote" disabled={!hasRemoteDataSource}>
            <RemoteSourceWidget remoteDataSourceConfig={remoteDataSourceConfig} />
          </Tabs.TabPane>
        </Tabs>
      </Modal>
    </Fragment>
  )
})
