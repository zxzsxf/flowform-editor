import axios from 'axios'
const host = 'http://127.0.0.1:7066'

export const saveStructure = (payload: any) => {
  return axios({
    url: `${host}/saveAll`,
    method: 'POST',
    data: payload,
  })
}