import { getQuery } from '@/utils/query-params'

export interface EditorInfo {
  sceneParams: string
  scene: 'frontEnd' | 'sgs' | 'preview' | 'backend' // 新增 backend
  isSgs: boolean
  isPreview: boolean
  isFrontEnd: boolean
  isBackend: boolean // 新增
}

declare global {
  interface Window {
    globalInfo: EditorInfo
  }
}

const initInfo = (): EditorInfo => {
  const sceneStr = getQuery('scene')
  const sceneParams = getQuery('sceneParams')

  let scene: EditorInfo['scene'] = 'frontEnd'

  if (sceneStr) {
    scene = sceneStr as EditorInfo['scene']
  }

  return {
    sceneParams,
    scene,
    isSgs: scene === 'sgs',
    isPreview: scene === 'preview',
    isFrontEnd: scene === 'frontEnd',
    isBackend: scene === 'backend',
  }
}

export const getGlobalInfo = () => {
  if (window.globalInfo) return window.globalInfo
  window.globalInfo = initInfo()
  return window.globalInfo
}
