import { Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  EmptyState,
  ErrorState,
  LoadingGrid,
} from "../../components/common/StateMessage";
import MovieGrid from "../../components/movie/MovieGrid";
import { movieService } from "../../services/movie.service";

const container =
  "mx-auto w-[calc(100%-2rem)] max-w-[1180px] sm:w-[calc(100%-3rem)]";
const button =
  "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-brand bg-brand px-4 text-sm font-extrabold text-white transition-colors hover:bg-brand-light disabled:opacity-50";

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const initial = params.get("q") || "";
  const [query, setQuery] = useState(initial);
  const [genres, setGenres] = useState([]);
  const [genre, setGenre] = useState("");
  const [result, setResult] = useState(null);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    movieService
      .genres()
      .then((data) => setGenres(data.genres || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const submitted = params.get("q") || "";
    const genreId = params.get("genre") || "";
    setQuery(submitted);
    setGenre(genreId);

    if (!submitted && !genreId) {
      setResult(null);
      setStatus("idle");
      return;
    }

    setStatus("loading");
    const request = genreId
      ? movieService.byGenre(genreId)
      : movieService.search(submitted);

    request
      .then((data) => {
        setResult(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [params]);

  function submit(event) {
    event.preventDefault();
    const next = {};
    if (query.trim()) next.q = query.trim();
    if (genre) next.genre = genre;
    setParams(next);
  }

  function clearFilters() {
    setQuery("");
    setGenre("");
    setParams({});
  }

  function selectGenre(genreId) {
    const next = {};
    if (query.trim()) next.q = query.trim();
    if (genreId) next.genre = genreId;
    setParams(next);
  }

  const activeGenreName = genres.find((g) => String(g.id) === String(genre))?.name;
  const activeQuery = params.get("q") || "";
  const hasFilters = Boolean(activeQuery || genre);

  return (
    <div className={`${container} pb-20 pt-10 sm:pt-14`}>
      {/* Header */}
      <div className="relative mb-8 max-w-[720px]">
        <div className="pointer-events-none absolute -top-16 -left-10 h-40 w-40 rounded-full bg-brand/15 blur-3xl" />
        <p className="relative mb-3 inline-flex items-center gap-1.5 rounded-full border border-brand/25 bg-brand/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand-light">
          Find your next favourite
        </p>
        <h1 className="relative font-display text-4xl leading-[1.02] sm:text-6xl">
          Search the screen
        </h1>
        <p className="relative mt-3 leading-relaxed text-[#cfccd0]">
          Explore the live movie catalog powered by TMDB.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <form
        className="mb-5 rounded-2xl border border-line bg-surface/90 p-2.5 shadow-xl shadow-black/20 backdrop-blur-md transition-colors focus-within:border-brand/50"
        onSubmit={submit}
      >
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          {/* Search Input */}
          <label className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl bg-black/20 px-3.5 py-2.5 text-muted ring-1 ring-white/5 focus-within:ring-brand/40">
            <Search size={19} className="shrink-0 text-brand-light" />
            <span className="sr-only">Search movies</span>
            <input
              className="min-w-0 flex-1 bg-transparent text-sm text-copy outline-none placeholder:text-muted sm:text-base"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search titles, stories, moments…"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="rounded-full p-1 text-muted transition-colors hover:bg-white/10 hover:text-copy"
                aria-label="Clear search input"
              >
                <X size={15} />
              </button>
            )}
          </label>

          {/* Genre Select */}
          <label className="flex items-center gap-2 rounded-xl bg-black/20 px-3.5 py-2.5 text-muted ring-1 ring-white/5 focus-within:ring-brand/40 sm:w-48">
            <SlidersHorizontal size={16} className="shrink-0 text-brand-light" />
            <span className="sr-only">Genre</span>
            <select
              className="w-full cursor-pointer bg-transparent text-sm text-copy outline-none [&>option]:bg-neutral-900 [&>option]:text-white"
              value={genre}
              onChange={(event) => setGenre(event.target.value)}
            >
              <option value="">All genres</option>
              {genres.map((item) => (
                <option value={item.id} key={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          {/* Submit Button */}
          <button className={`${button} min-h-[44px] rounded-xl px-6`} type="submit">
            <Search size={16} />
            Search
          </button>
        </div>

        {/* Quick Genre Chips */}
        {genres.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-line/60 pt-3">
            <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-muted">
              Quick filter:
            </span>
            <button
              type="button"
              onClick={() => selectGenre("")}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                !genre
                  ? "bg-brand text-white"
                  : "bg-white/5 text-muted hover:bg-white/10 hover:text-copy"
              }`}
            >
              All
            </button>
            {genres.slice(0, 8).map((item) => {
              const active = String(genre) === String(item.id);
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => selectGenre(active ? "" : item.id)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-brand text-white"
                      : "bg-white/5 text-muted hover:bg-white/10 hover:text-copy"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        )}
      </form>

      {/* Active Filters Bar */}
      {hasFilters && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line/70 bg-surface/50 px-4 py-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-2 text-muted">
            <span className="font-semibold text-copy">Active filters:</span>
            {activeQuery && (
              <span className="inline-flex items-center gap-1 rounded-md bg-brand/15 px-2 py-0.5 font-medium text-brand-light">
                “{activeQuery}”
              </span>
            )}
            {activeGenreName && (
              <span className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-0.5 font-medium text-copy">
                Genre: {activeGenreName}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1 font-semibold text-muted transition-colors hover:text-brand-light"
          >
            <X size={14} /> Clear all
          </button>
        </div>
      )}

      {/* States */}
      {status === "loading" && <LoadingGrid />}

      {status === "error" && (
        <ErrorState message="Search could not be completed. Please try again." />
      )}

      {status === "idle" && (
        <EmptyState
          title="What are you in the mood for?"
          message="Search a title or choose a genre to begin."
        />
      )}

      {status === "ready" &&
        (result?.results?.length ? (
          <>
            <div className="mb-5 flex items-center justify-between gap-4">
              <p className="text-sm text-muted">
                <span className="font-bold text-copy">
                  {result.total_results?.toLocaleString() || result.results.length}
                </span>{" "}
                {result.results.length === 1 ? "title" : "titles"} found
              </p>
              <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted">
                Sorted by popularity
              </span>
            </div>
            <MovieGrid movies={result.results} />
          </>
        ) : (
          <EmptyState
            title="No titles found"
            message="Try a new title, a shorter query, or another genre."
          />
        ))}
    </div>
  );
}