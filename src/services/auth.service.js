import api from './api'

export const authService = {
  register: (payload) => api.post('/auth/register', payload).then(({ data }) => data.data.user),
  login: (payload) => api.post('/auth/login', payload).then(({ data }) => data.data),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me').then(({ data }) => data.data.user),
  updateProfile: (payload) => api.patch('/auth/me', payload).then(({ data }) => data.data.user),
  changePassword: (payload) => api.patch('/auth/change-password', payload),
}
