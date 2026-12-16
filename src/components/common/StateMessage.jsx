import { AlertCircle, Film, Inbox } from 'lucide-react'

const messageClass = 'mx-auto my-8 max-w-xl rounded-xl border border-dashed border-line px-5 py-10 text-center text-muted'

export function LoadingGrid() {
  return <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:gap-5" aria-label="Loading movies">{Array.from({ length: 6 }, (_, index) => <div className="aspect-[2/3] animate-pulse rounded-[10px] bg-surface-2" key={index} />)}</div>
}

export function EmptyState({ title = 'Nothing here yet', message = 'Try a different search or return later.', action }) {
  return <section className={messageClass}><Inbox className="mx-auto text-brand-light" size={28} /><h2 className="mt-3 text-lg font-semibold text-copy">{title}</h2><p className="mt-1.5">{message}</p>{action}</section>
}

export function ErrorState({ message = 'We could not load this right now.', action }) {
  return <section className={messageClass}><AlertCircle className="mx-auto text-danger" size={28} /><h2 className="mt-3 text-lg font-semibold text-copy">Something went wrong</h2><p className="mt-1.5">{message}</p>{action}</section>
}

export function PageLoading() {
  return <section className={messageClass}><Film className="mx-auto text-brand-light" size={28} /><h2 className="mt-3 text-lg font-semibold text-copy">Loading MovieHub</h2><p className="mt-1.5">Setting the scene…</p></section>
}
