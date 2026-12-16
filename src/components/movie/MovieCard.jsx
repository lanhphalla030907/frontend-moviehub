import { Bookmark, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate, imageUrl, rating } from '../../utils/movie'

export default function MovieCard({ movie, priority = false, action }) {
  const poster = imageUrl(movie.poster_path)
  const title = movie.title || movie.name
  return <article className="min-w-0"><Link className="group relative block aspect-[2/3] overflow-hidden rounded-[10px] bg-surface" to={`/movies/${movie.id}`} aria-label={`View ${title}`}>{poster ? <img className="size-full object-cover transition duration-300 group-hover:scale-105" loading={priority ? 'eager' : 'lazy'} src={poster} alt={`${title} poster`} /> : <div className="grid h-full place-items-center bg-[#30303a] text-xs text-muted">No poster</div>}<span className="absolute top-2 left-2 flex items-center gap-0.5 rounded-md bg-brand px-1.5 py-1 text-[11px] font-black text-[#211b12]"><Star size={13} fill="currentColor" />{rating(movie.vote_average)}</span></Link><div><h3 className="mt-2.5 overflow-hidden text-sm font-semibold text-ellipsis whitespace-nowrap"><Link className="transition-colors hover:text-brand-light" to={`/movies/${movie.id}`}>{title}</Link></h3><p className="mt-1 text-xs text-muted">{formatDate(movie.release_date || movie.first_air_date)}</p>{action && <button type="button" className="mt-1.5 flex items-center gap-1 border-0 bg-transparent p-0 text-xs text-muted transition-colors hover:text-copy" onClick={action.onClick}><Bookmark size={15} fill={action.active ? 'currentColor' : 'none'} />{action.label}</button>}</div></article>
}
