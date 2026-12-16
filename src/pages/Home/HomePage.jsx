import { ArrowRight, Play, Star, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import MovieGrid from "../../components/movie/MovieGrid";
import { ErrorState, LoadingGrid } from "../../components/common/StateMessage";
import { movieService } from "../../services/movie.service";
import { imageUrl, rating } from "../../utils/movie";
import { useLanguage } from "../../i18n";

const container =
  "mx-auto w-[calc(100%-2rem)] max-w-[1180px] sm:w-[calc(100%-3rem)]";

function MovieShelf({ title, caption, movies, loading }) {
  const { t } = useLanguage();
  return (
    <section className={`${container} pt-12 sm:pt-14 lg:pt-[72px]`}>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="h-8 w-1 rounded-full bg-brand sm:h-9" />
          <div>
            <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand-light">
              {caption}
            </p>
            <h2 className="font-display text-3xl leading-none sm:text-[2rem]">
              {title}
            </h2>
          </div>
        </div>
        <Link
          to="/search"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-muted transition-colors hover:border-brand/50 hover:bg-brand/10 hover:text-copy sm:text-sm"
        >
          {t("common.viewAll")} <ArrowRight size={15} />
        </Link>
      </div>
      {loading ? <LoadingGrid /> : <MovieGrid movies={movies} />}
    </section>
  );
}

const SLIDE_DURATION = 6500;

function HeroStage({ movies }) {
  const { t } = useLanguage();
  const slides = movies.slice(0, 5);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const step = 100 / (SLIDE_DURATION / 50);
    const interval = setInterval(() => {
      setTick((prev) => {
        if (prev >= 100) {
          setActive((a) => (a + 1) % slides.length);
          return 0;
        }
        return prev + step;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [paused, slides.length]);

  useEffect(() => {
    setTick(0);
  }, [active]);

  if (!slides.length) return null;
  const movie = slides[active];

  return (
    <section
      className="relative isolate -mt-[68px] overflow-hidden bg-[#07080b] pt-[68px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Crossfading backdrops with slow Ken Burns */}
      {slides.map((m, idx) => (
        <div
          key={m.id}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${
            idx === active ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className={`h-full w-full bg-cover bg-center transition-transform duration-[7000ms] ease-linear ${
              idx === active ? "scale-110" : "scale-100"
            }`}
            style={{
              backgroundImage: `url(${imageUrl(m.backdrop_path, "w1280")})`,
            }}
          />
        </div>
      ))}

      {/* Soft blurred color wash */}
      <div
        className="absolute inset-0 opacity-40 blur-3xl transition-all duration-1000"
        style={{
          backgroundImage: `url(${imageUrl(movie.backdrop_path, "w780")})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Multi-layer cinematic overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#07080b] via-[#07080b]/85 to-[#07080b]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#07080b] via-transparent to-[#07080b]/60" />
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.06),transparent_55%)]" />
      <div className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-brand/25 blur-[130px]" />

      <div
        className={`${container} relative z-10 grid min-h-[540px] items-center gap-10 py-12 sm:min-h-[620px] sm:py-20 lg:grid-cols-12`}
      >
        {/* Left: Editorial Content */}
        <div className="relative lg:col-span-8">
          {/* Giant translucent index number */}
          <span
            aria-hidden="true"
            key={`idx-${active}`}
            className="pointer-events-none absolute -top-14 -left-3 select-none font-display text-[8rem] leading-none text-white/[0.055] transition-all duration-700 sm:text-[11rem] lg:text-[12rem]"
          >
            0{active + 1}
          </span>

          {/* Animated content wrapper */}
          <div
            key={movie.id}
            className="relative animate-[heroFade_700ms_ease-out]"
          >
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand-light backdrop-blur-md">
              <TrendingUp size={13} /> {t("home.spotlight")}
            </p>

            <h1 className="max-w-[720px] bg-gradient-to-b from-white via-white to-white/75 bg-clip-text font-display text-4xl leading-[0.98] text-transparent drop-shadow-sm sm:text-6xl lg:text-7xl xl:text-[5rem]">
              {movie.title || movie.name}
            </h1>

            {/* Glass metadata bar */}
            <div className="mt-5 inline-flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-black/40 px-4 py-2 text-sm backdrop-blur-md">
              <span className="inline-flex items-center gap-1.5 font-extrabold text-amber-400">
                <Star size={14} fill="currentColor" />
                {rating(movie.vote_average)}
              </span>
              {movie.release_date && (
                <>
                  <span className="h-4 w-px bg-white/15" />
                  <span className="text-neutral-200">
                    {movie.release_date.slice(0, 4)}
                  </span>
                </>
              )}
            </div>

            <p className="mt-5 line-clamp-3 max-w-[540px] text-sm leading-relaxed text-neutral-300 sm:text-base">
              {movie.overview}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={`/movies/${movie.id}`}
                className="group inline-flex min-h-12 items-center gap-2 rounded-xl bg-brand px-6 text-sm font-extrabold text-white shadow-xl shadow-brand/30 ring-2 ring-brand/40 ring-offset-2 ring-offset-[#07080b] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-light hover:shadow-brand/50"
              >
                <Play
                  size={17}
                  fill="currentColor"
                  className="transition-transform duration-300 group-hover:scale-110"
                />
                {t("common.details")}
              </Link>
              <Link
                to="/search"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-6 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20"
              >
                {t("nav.explore")}
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop: Vertical numbered switcher rail */}
        <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
          <div className="flex w-full max-w-[270px] flex-col gap-2.5">
            {slides.map((m, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`group relative flex items-center gap-3 overflow-hidden rounded-xl border p-2.5 text-left backdrop-blur-xl transition-all duration-300 ${
                    isActive
                      ? "border-brand/60 bg-black/65 shadow-lg shadow-brand/20 scale-[1.02]"
                      : "border-white/10 bg-black/35 opacity-75 hover:opacity-100 hover:border-white/25 hover:translate-x-[-2px]"
                  }`}
                >
                  <span
                    className={`font-display text-lg leading-none transition-colors ${
                      isActive ? "text-brand-light" : "text-neutral-500"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <div
                    className={`shrink-0 overflow-hidden rounded-md bg-neutral-900 transition-all duration-300 ${
                      isActive ? "h-12 w-9" : "h-10 w-7"
                    }`}
                  >
                    <img
                      src={imageUrl(m.poster_path, "w185")}
                      alt={m.title || m.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-xs font-bold text-white">
                      {m.title || m.name}
                    </p>
                    <p className="text-[10px] text-neutral-400">
                      ★ {rating(m.vote_average)}
                    </p>
                  </div>
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 h-[2px] bg-brand transition-[width] duration-100 ease-linear"
                      style={{ width: `${tick}%` }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet: Compact Top 5 horizontal strip */}
      <div className="relative z-10 pb-6 lg:hidden">
        <div className="mx-auto w-[calc(100%-2rem)] sm:w-[calc(100%-3rem)]">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-neutral-400">
              Top 5 Trending
            </span>
            <span className="font-display text-xs text-neutral-400">
              <span className="text-brand-light">0{active + 1}</span> / 0
              {slides.length}
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {slides.map((m, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`relative flex w-[72px] shrink-0 flex-col overflow-hidden rounded-lg border text-left transition-all duration-300 ${
                    isActive
                      ? "border-brand/70 bg-black/60 shadow-lg shadow-brand/20"
                      : "border-white/10 bg-black/35 opacity-70"
                  }`}
                >
                  <div className="aspect-[2/3] w-full bg-neutral-900">
                    <img
                      src={imageUrl(m.poster_path, "w185")}
                      alt={m.title || m.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                  <span className="absolute left-1 top-1 font-display text-[10px] leading-none text-white/80">
                    0{idx + 1}
                  </span>
                  <span className="absolute bottom-1 left-1 right-1 line-clamp-1 text-[9px] font-bold text-white">
                    {m.title || m.name}
                  </span>
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 h-[2px] bg-brand transition-[width] duration-100 ease-linear"
                      style={{ width: `${tick}%` }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const { t } = useLanguage();
  const [data, setData] = useState({ trending: [], popular: [], upcoming: [] });
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    Promise.all([
      movieService.trending(),
      movieService.popular(),
      movieService.upcoming(),
    ])
      .then(([trending, popular, upcoming]) => {
        setData({
          trending: trending.results || [],
          popular: popular.results || [],
          upcoming: upcoming.results || [],
        });
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  if (status === "error")
    return (
      <div className={`${container} pt-12 sm:pt-16`}>
        <ErrorState message={t("common.error")} />
      </div>
    );

  const featured = data.trending[0];

  return (
    <div className="pb-16">
      {featured && <HeroStage movies={data.trending} />}

      {!featured && status === "loading" && (
        <div className={`${container} pt-12 sm:pt-16`}>
          <LoadingGrid />
        </div>
      )}

      <MovieShelf
        title={t("home.trending")}
        caption={t("home.conversation")}
        movies={data.trending.slice(1)}
        loading={status === "loading"}
      />
      <MovieShelf
        title={t("home.popular")}
        caption={t("home.favourites")}
        movies={data.popular}
        loading={status === "loading"}
      />
      <MovieShelf
        title={t("home.upcoming")}
        caption={t("home.dates")}
        movies={data.upcoming}
        loading={status === "loading"}
      />
    </div>
  );
}