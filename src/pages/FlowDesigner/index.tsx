import React, { useEffect, useMemo, useState } from 'react'
import { Spin } from 'antd'
import { KeyCode, Shortcut, createDesigner } from '@designable/core'
import { transformToSchema, transformToTreeNode } from '@designable/formily-transformer'
import FFDesigner from '@/components/designable/designable'
import { queryForm, saveForm, serviceError, StoredForm } from '@/api'
import { getGlobalInfo } from '@/utils/get-global-info'
import { ManageDesigner } from './ManageDesigner'
import { designerMode } from '@/manage/mode'

const params = new URLSearchParams(window.location.search)
const formCode = params.get('formCode') || ''
const returnTo = params.get('returnTo') || ''
const mode = designerMode(params)

const safeReturnUrl = (): string | null => {
  try {
    const url = new URL(returnTo)
    if (!['http:', 'https:'].includes(url.protocol)) return null
    const allowedOrigin = process.env.FLOWFORM_RETURN_ORIGIN
    if (process.env.NODE_ENV === 'development') {
      if (!['localhost', '127.0.0.1'].includes(url.hostname)) return null
    } else if (!allowedOrigin || url.origin !== new URL(allowedOrigin).origin) return null
    return url.toString()
  } catch {
    return null
  }
}

const LegacyDesigner: React.FC = () => {
  const engine = useMemo(() => createDesigner({
    rootComponentName: 'Form',
    shortcuts: [new Shortcut({
      codes: [[KeyCode.Meta, KeyCode.S], [KeyCode.Control, KeyCode.S]],
      handler: async ctx => { console.log('saveSchema', ctx.engine) },
    })],
  }), [])

  return <div><FFDesigner engine={engine} /></div>
}

const ProjectDesigner: React.FC = () => {
  const [metadata, setMetadata] = useState<Omit<StoredForm, 'schema'>>({
    formCode,
    title: params.get('title') || '新表单',
    placement: params.get('placement') === 'route' ? 'route' : 'inline',
    path: params.get('path') || undefined,
  })
  const [loading, setLoading] = useState(Boolean(formCode))
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  const engine = useMemo(() => createDesigner({
    rootComponentName: 'Form',
    shortcuts: [new Shortcut({
      codes: [[KeyCode.Meta, KeyCode.S], [KeyCode.Control, KeyCode.S]],
      handler: () => { document.getElementById('flowform-save')?.click() },
    })],
  }), [])

  useEffect(() => {
    if (!formCode) return
    queryForm(formCode).then(stored => {
      if (stored) {
        setMetadata({ formCode: stored.formCode, title: stored.title, placement: stored.placement, path: stored.path })
        engine.setCurrentTree(transformToTreeNode({ schema: stored.schema }))
      }
    }).catch((cause: any) => setError(serviceError(cause, '加载表单')))
      .finally(() => setLoading(false))
  }, [engine])

  const handleSave = async () => {
    if (loading || getGlobalInfo().isPreview) return
    if (!formCode) { setError('缺少 formCode，请从业务项目打开编辑器'); return }
    setSaving(true)
    setSaved(false)
    setError('')
    try {
      const { schema } = transformToSchema(engine.getCurrentTree())
      await saveForm({ ...metadata, schema })
      setSaved(true)
    } catch (cause: any) {
      setError(serviceError(cause, '保存表单'))
    } finally {
      setSaving(false)
    }
  }

  const destination = safeReturnUrl()
  return (
    <div id="flowform-editor">
      {loading && <Spin tip="加载表单中..." style={{ position: 'absolute', zIndex: 10, top: '45%', left: '45%' }} />}
      <button id="flowform-save" type="button" onClick={handleSave} style={{ display: 'none' }} aria-label="保存表单" />
      <FFDesigner
        engine={engine}
        onSave={handleSave}
        onReturn={destination ? () => window.location.assign(destination) : undefined}
        saving={saving || loading}
        saved={saved}
        error={error}
      />
    </div>
  )
}

const FlowDesigner: React.FC = () => {
  if (mode === 'manage') return <ManageDesigner />
  return mode === 'project' ? <ProjectDesigner /> : <LegacyDesigner />
}

export default FlowDesigner
