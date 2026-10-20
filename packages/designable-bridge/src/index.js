const { createDesigner } = require('@designable/core')
const { transformToSchema, transformToTreeNode } = require('@designable/formily-transformer')

function createFormDesigner(workspaceId = 'lowcode') {
  const engine = createDesigner({ rootComponentName: 'Form' })
  engine.workbench.addWorkspace({ id: workspaceId })
  return engine
}

function loadFormSchema(engine, schema) {
  engine.setCurrentTree(transformToTreeNode({ schema }))
}

function readFormSchema(engine) {
  return transformToSchema(engine.getCurrentTree()).schema
}

module.exports = { createFormDesigner, loadFormSchema, readFormSchema }
