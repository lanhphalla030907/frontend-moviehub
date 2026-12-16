import api from './api'

export const reviewService = {
  listByMovie: (tmdbMovieId) => api.get(`/reviews/movie/${tmdbMovieId}`).then(({ data }) => data.data),
  create: (payload) => api.post('/reviews', payload).then(({ data }) => data.data),
  update: (reviewId, payload) => api.patch(`/reviews/${reviewId}`, payload).then(({ data }) => data.data),
  remove: (reviewId) => api.delete(`/reviews/${reviewId}`),
  moderateRemove: (reviewId) => api.delete(`/reviews/moderation/${reviewId}`),
}
