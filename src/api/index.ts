import axios from 'axios'
import { useExpressForms } from './form-source'
const cliHost = (process.env.FLOWFORM_CLI_API_URL || 'http://127.0.0.1:7066').replace(/\/$/, '')
const expressHost = (process.env.FLOWFORM_EXPRESS_API_URL || '').replace(/\/$/, '')
const fromFormBuilder = useExpressForms(new URLSearchParams(window.location.search).get('returnTo') || '')
const formHost = fromFormBuilder ? expressHost : cliHost
const formsUrl = `${formHost}/api/forms`

const serviceName = fromFormBuilder ? 'Express' : 'CLI'
export const serviceError = (cause: any, action: string): string => cause.response?.data?.msg || `${action}失败，请检查${serviceName}服务`

export const saveStructure = (payload: any) => {
  return axios({
    url: `${cliHost}/saveAll`,
    method: 'POST',
    data: payload,
  })
}

export interface StoredForm {
  formCode: string
  title: string
  placement: 'inline' | 'route'
  path?: string
  schema: any
}

export const queryForm = async (formCode: string): Promise<StoredForm | null> => {
  try {
    const response = await axios.get(`${formsUrl}/${encodeURIComponent(formCode)}`)
    return response.data.data
  } catch (error: any) {
    if (error.response?.status === 404) return null
    throw error
  }
}

export const saveForm = async (payload: StoredForm) => {
  const response = await axios.post(formsUrl, payload)
  return response.data.data
}
