import axios from 'axios'
const host = 'http://127.0.0.1:7066'

export const saveStructure = (payload: any) => {
  return axios({
    url: `${host}/saveAll`,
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
    const response = await axios.get(`${host}/api/forms/${encodeURIComponent(formCode)}`)
    return response.data.data
  } catch (error: any) {
    if (error.response?.status === 404) return null
    throw error
  }
}

export const saveForm = async (payload: StoredForm) => {
  const response = await axios.post(`${host}/api/forms`, payload)
  return response.data.data
}
