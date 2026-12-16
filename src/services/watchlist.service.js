import api from './api'

export const watchlistService = {
  list: () => api.get('/watchlist').then(({ data }) => data.data),
  add: (tmdbMovieId) => api.post('/watchlist', { tmdbMovieId }).then(({ data }) => data.data),
  remove: (tmdbMovieId) => api.delete(`/watchlist/${tmdbMovieId}`),
}
