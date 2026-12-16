export default function Spinner({ label = 'Loading' }) {
  return <span className="inline-block size-5 animate-spin rounded-full border-2 border-brand/30 border-t-brand" role="status" aria-label={label} />
}
