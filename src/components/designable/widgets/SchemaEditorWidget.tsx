import React from 'react'
import { transformToSchema, transformToTreeNode } from '@designable/formily-transformer'
import { TreeNode, ITreeNode } from '@designable/core'
import { MonacoInput } from '@designable/react-settings-form'

export interface ISchemaEditorWidgetProps {
  tree: TreeNode
  onChange?: (tree: ITreeNode) => void
}

export const SchemaEditorWidget: React.FC<ISchemaEditorWidgetProps> = props => {
  return (
    <MonacoInput
      {...props}
      value={JSON.stringify(transformToSchema(props.tree)?.schema, null, 2)}
      onChange={value => {
        props.onChange?.(
          transformToTreeNode({
            form: {},
            schema: JSON.parse(value),
          }),
        )
      }}
      language="json"
    />
  )
}
