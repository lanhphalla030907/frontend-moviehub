import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
})

let accessToken = null
let refreshPromise = null

export function setAccessToken(token) {
  accessToken = token || null
}

export function clearAccessToken() {
  accessToken = null
}

export async function refreshAccessToken() {
  if (!refreshPromise) {
    refreshPromise = api.post('/auth/refresh', undefined, { skipAuthRefresh: true })
      .then(({ data }) => {
        const token = data?.data?.accessToken
        setAccessToken(token)
        return token
      })
      .finally(() => { refreshPromise = null })
  }
  return refreshPromise
}

api.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config
    const isRefresh = original?.url === '/auth/refresh'
    if (error.response?.status !== 401 || original?._retry || original?.skipAuthRefresh || isRefresh) {
      return Promise.reject(error)
    }
    original._retry = true
    try {
      const token = await refreshAccessToken()
      if (!token) throw error
      original.headers.Authorization = `Bearer ${token}`
      return api(original)
    } catch {
      clearAccessToken()
      return Promise.reject(error)
    }
  },
)

export default api
