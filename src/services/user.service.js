import api from './api'

export const userService = {
  list: (page = 1) => api.get('/admin/users', { params: { page } }).then(({ data }) => data.data),
  details: (userId) => api.get(`/admin/users/${userId}`).then(({ data }) => data.data),
  updateStatus: (userId, isActive) => api.patch(`/admin/users/${userId}/status`, { isActive }).then(({ data }) => data.data),
  assignRole: (userId, role) => api.post(`/admin/users/${userId}/roles`, { role }).then(({ data }) => data.data),
  removeRole: (userId, role) => api.delete(`/admin/users/${userId}/roles`, { data: { role } }).then(({ data }) => data.data),
}
