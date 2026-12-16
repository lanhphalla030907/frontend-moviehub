import MovieCard from './MovieCard'

export default function MovieGrid({ movies = [], action }) {
  return <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:gap-5">{movies.map((movie, index) => <MovieCard key={movie.id} movie={movie} priority={index < 4} action={action ? action(movie) : null} />)}</div>
}
