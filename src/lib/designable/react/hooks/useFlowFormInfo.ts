import { useDesigner } from './useDesigner'
import { flowformInfo } from '@designable/core'

export const useflowformInfo = (): flowformInfo => {
  const designer = useDesigner()
  return designer.flowformInfo
}
