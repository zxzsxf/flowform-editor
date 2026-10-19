const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const Module = require('node:module')
const ts = require('typescript')

const filename = path.join(__dirname, '../src/api/form-source.ts')
const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS }
}).outputText
const sourceModule = new Module(filename, module)
sourceModule._compile(compiled, filename)
const { useExpressForms } = sourceModule.exports

test('form-builder origin selects Express regardless of build environment', () => {
  assert.equal(useExpressForms('http://localhost:3001/form-builder'), true)
  assert.equal(useExpressForms('http://localhost:3001/form-builder/?tab=all'), true)
  assert.equal(useExpressForms('http://localhost:3000/form-builder'), false)
  assert.equal(useExpressForms('http://127.0.0.1:3001/form-builder'), false)
  assert.equal(useExpressForms('http://localhost:3001/test'), false)
  assert.equal(useExpressForms('invalid'), false)
})
