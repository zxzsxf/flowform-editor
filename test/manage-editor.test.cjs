const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const Module = require('node:module')
const ts = require('typescript')

const load = (relative, dependencies = {}) => {
  const filename = path.join(__dirname, relative)
  const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText
  const loaded = new Module(filename, module)
  loaded.require = request => dependencies[request] || module.require(request)
  loaded._compile(compiled, filename)
  return loaded.exports
}
const { designerMode } = load('../src/manage/mode.ts')
const { isManageMessage } = load('../src/manage/protocol.ts')
const { createManageSession } = load('../src/manage/session.ts', {
  './protocol': load('../src/manage/protocol.ts'),
})

test('management mode takes precedence without changing project and legacy URL selection', () => {
  const mode = query => designerMode(new URLSearchParams(query))
  assert.equal(mode('flowformMode=manage&returnTo=http://localhost:3000&formCode=abc'), 'manage')
  assert.equal(mode('flowformMode=project'), 'project')
  assert.equal(mode('returnTo=http://localhost:3000&formCode=abc'), 'project')
  assert.equal(mode('formCode=abc&scene=frontEnd'), 'legacy')
  assert.equal(mode('scene=backend'), 'legacy')
  assert.equal(mode(''), 'legacy')
})

test('both applications use the same versioned management wire contract', () => {
  const editor = fs.readFileSync(path.join(__dirname, '../src/manage/protocol.ts'), 'utf8')
  const host = fs.readFileSync(path.join(__dirname, '../../react-app/src/lowcode/manage-editor-protocol.ts'), 'utf8')
  const canonical = source => ts.createPrinter({ removeComments: true }).printFile(
    ts.createSourceFile('protocol.ts', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS),
  )
  assert.equal(canonical(editor), canonical(host))
})

test('wire messages reject missing identity, malformed schema and invalid message kinds', () => {
  const base = { channel: 'flowform-manage', version: 1, sessionId: 'test', requestId: 'read' }
  assert.equal(isManageMessage({ ...base, type: 'connect' }), true)
  assert.equal(isManageMessage({ ...base, type: 'schema', schema: {
    type: 'object', properties: { enabled: { type: 'boolean', 'x-component': 'Switch' } },
  } }), true)
  for (const message of [
    { ...base, type: 'unknown' },
    { ...base, type: 'ready', version: 2 },
    { ...base, type: 'ready', requestId: '' },
    { ...base, type: 'schema', schema: { type: 'object', properties: { invalid: [] } } },
    { ...base, type: 'schema', schema: { type: 'string' } },
  ]) assert.equal(isManageMessage(message), false)
})

const session = () => {
  const responses = []
  const errors = []
  const schemas = []
  let current = { type: 'object', properties: {} }
  const parent = { postMessage: (...args) => responses.push(args) }
  const receive = createManageSession({
    origin: 'http://localhost:3000', sessionId: 'test', parent,
    initialize: schema => { schemas.push(schema); current = schema },
    readSchema: () => current,
    onError: message => errors.push(message),
  })
  const send = (type, extra = {}, event = {}) => receive({
    source: parent, origin: 'http://localhost:3000',
    data: { channel: 'flowform-manage', version: 1, sessionId: 'test', requestId: 'request', type, ...extra },
    ...event,
  })
  return { responses, errors, schemas, send }
}

test('editor validates origin, parent window, session and version before touching the tree', () => {
  const editor = session()
  editor.send('connect', {}, { origin: 'http://untrusted.example' })
  editor.send('connect', {}, { source: {} })
  editor.send('connect', { sessionId: 'stale' })
  editor.send('connect', { version: 2 })
  assert.equal(editor.responses.length, 0)
  editor.send('connect')
  assert.equal(editor.responses[0][0].type, 'ready')
  assert.equal(editor.responses[0][1], 'http://localhost:3000')
})

test('editor initializes once and reads nested Card and Switch fields without resetting history', () => {
  const editor = session()
  const schema = { type: 'object', properties: {
    card: { type: 'void', 'x-component': 'Card', properties: {
      name: { type: 'string', 'x-component': 'Input', required: true },
    } },
    disabled: { type: 'boolean', 'x-component': 'Switch' },
  } }
  editor.send('initialize', { schema })
  editor.send('initialize', { schema: { type: 'object', properties: {} } })
  assert.deepEqual(editor.schemas, [schema])
  editor.send('read-schema')
  assert.deepEqual(editor.responses.at(-1)[0], {
    channel: 'flowform-manage', version: 1, sessionId: 'test', requestId: 'request', type: 'schema', schema,
  })
})

test('editor reports reads before initialization and ignores malformed initialization', () => {
  const editor = session()
  editor.send('read-schema')
  assert.equal(editor.responses.at(-1)[0].type, 'error')
  assert.deepEqual(editor.errors, ['编辑器尚未初始化'])
  editor.send('initialize', { schema: { type: 'object', properties: { invalid: null } } })
  assert.equal(editor.schemas.length, 0)
})
