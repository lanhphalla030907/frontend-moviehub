import api from './api'

const request = (path, params) => api.get(path, { params }).then(({ data }) => data.data)

export const movieService = {
  trending: () => request('/movies/trending'),
  popular: (page = 1) => request('/movies/popular', { page }),
  upcoming: (page = 1) => request('/movies/upcoming', { page }),
  details: (movieId) => request(`/movies/${movieId}`),
  search: (query, page = 1) => request('/movies/search', { query, page }),
  genres: () => request('/movies/genres'),
  byGenre: (genreId, page = 1) => request(`/movies/genre/${genreId}`, { page }),
}
