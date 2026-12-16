import { useEffect, useState } from 'react'
import { EmptyState, ErrorState, LoadingGrid } from '../../components/common/StateMessage'
import MovieGrid from '../../components/movie/MovieGrid'
import { movieService } from '../../services/movie.service'
import { watchlistService } from '../../services/watchlist.service'

export default function WatchlistPage() {
  const [movies, setMovies] = useState([]); const [status, setStatus] = useState('loading')
  function load() { setStatus('loading'); watchlistService.list().then(async (items) => { const results = await Promise.all(items.map((item) => movieService.details(item.tmdbMovieId).catch(() => null))); setMovies(results.filter(Boolean)); setStatus('ready') }).catch(() => setStatus('error')) }
  useEffect(load, [])
  async function remove(movie) { await watchlistService.remove(movie.id); setMovies((current) => current.filter((item) => item.id !== movie.id)) }
  return <div className="mx-auto w-[calc(100%-2rem)] max-w-[1180px] pt-12 sm:w-[calc(100%-3rem)] sm:pt-16"><div className="mb-7 max-w-[690px]"><p className="mb-3 text-[11px] font-extrabold tracking-[0.14em] text-brand-light uppercase">Your saved stories</p><h1 className="font-display text-5xl leading-[.98] sm:text-6xl">Watchlist</h1><p className="mt-3 leading-relaxed text-[#cfccd0]">Every title you want to come back to, in one quiet place.</p></div>{status === 'loading' && <LoadingGrid />}{status === 'error' && <ErrorState message="We could not load your watchlist." />}{status === 'ready' && (movies.length ? <MovieGrid movies={movies} action={(movie) => ({ label: 'Remove', onClick: () => remove(movie) })} /> : <EmptyState title="Your watchlist is empty" message="Save a title from its details page and it will appear here." />)}</div>
}
