import React from 'react'
import 'antd/dist/antd.less'
import {
  Designer,
  DesignerToolsWidget,
  ViewToolsWidget,
  Workspace,
  OutlineTreeWidget,
  ResourceWidget,
  HistoryWidget,
  CompositePanel,
  WorkspacePanel,
  ToolbarPanel,
  ViewportPanel,
  StudioPanel,
  ViewPanel,
  SettingsPanel,
  ComponentTreeWidget,
} from '@designable/react'
import { SettingsForm, setNpmCDNRegistry, MonacoInput } from '@designable/react-settings-form'
import { GlobalRegistry, Engine } from '@designable/core'
import * as components from '../materials/index'
import { getComponentList } from './functions/get-component-list'

import { SchemaEditorWidget } from './widgets/SchemaEditorWidget'
import { ActionsWidget } from './widgets/actions-widget'
// import { YapiStructureWidget } from './widgets/yapi-structure-widget'
// import './styles.scss'
// import * as icons from './icons'
// import { FillterProvider } from './widgets/filter-provider'

GlobalRegistry.setDesignerLanguage('zh-CN')

const CompositePanelItem: any = CompositePanel.Item

const FFDesigner: React.FC<any> = function ({
  engine,
  onSave,
  onReturn,
  saving,
  saved,
  error,
  actions,
  materials = components,
  resourceGroups = getComponentList(),
}: any) {
  return (
    <Designer engine={engine}>
      <StudioPanel actions={actions === undefined ? (
        <ActionsWidget
          engine={engine}
          onSave={onSave}
          onReturn={onReturn}
          saving={saving}
          saved={saved}
          error={error}
        />
      ) : actions}>
      {/* <StudioPanel> */}
        <CompositePanel>
          <CompositePanelItem title="组件" icon="Component">
            {/* <FillterProvider> */}
            {resourceGroups.map((item: ReturnType<typeof getComponentList>[number]) => (
              <ResourceWidget key={item.title} title={item.title} sources={item.sources} />
            ))}
            {/* </FillterProvider> */}
          </CompositePanelItem>
          <CompositePanelItem title="大纲" icon="Outline">
            <OutlineTreeWidget />
          </CompositePanelItem>
          <CompositePanelItem title="历史记录" icon="History">
            <HistoryWidget />
          </CompositePanelItem>
        </CompositePanel>
        <Workspace id="form">
          <WorkspacePanel>
            <ToolbarPanel>
              <DesignerToolsWidget />
              <ViewToolsWidget />
            </ToolbarPanel>
            <ViewportPanel style={{ height: '100%' }}>
              <ViewPanel type="DESIGNABLE">
                {() => {
                  return <ComponentTreeWidget components={materials} className="efx" />
                }}
              </ViewPanel>
              <ViewPanel type="JSONTREE" scrollable={false}>
                {(tree, onChange) => <SchemaEditorWidget tree={tree} onChange={onChange} />}
              </ViewPanel>
              {/* <ViewPanel type="PREVIEW">{tree => <PreviewWidget tree={tree} />}</ViewPanel> */}
              {/* <ViewPanel type="MARKUP">
                {(tree, onChange) => <YapiStructureWidget tree={tree} onChange={onChange} />}
              </ViewPanel> */}
            </ViewportPanel>
          </WorkspacePanel>
        </Workspace>
        <SettingsPanel title="panels.PropertySettings">
          <SettingsForm uploadAction="https://" />
        </SettingsPanel>
      </StudioPanel>
    </Designer>
  )
}
export default FFDesigner
