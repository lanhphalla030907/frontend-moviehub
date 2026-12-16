import { Clapperboard } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { authService } from '../../services/auth.service'
import { useAuth } from '../../hooks/useAuth'
import { getApiErrorMessage } from '../../utils/api-error'

const button = 'inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-brand bg-brand px-4 text-sm font-extrabold text-white transition-colors hover:bg-brand-light disabled:opacity-60'
const input = 'mt-1.5 w-full rounded-md border border-line bg-[#111116] px-3 py-2.5 text-sm text-white outline-none transition focus:border-brand'
const label = 'flex flex-col text-sm font-bold text-[#ddd]'

function AuthFrame({ title, subtitle, children, footer }) { return <div className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_80%_10%,#e5bb7626,transparent_30%)] px-4 py-8 sm:px-7"><section className="grid w-full max-w-[440px] gap-6 rounded-[14px] border border-line bg-surface/95 p-6 sm:p-[34px]"><Link className="flex items-center gap-2 text-lg font-extrabold" to="/"><span className="grid size-7 place-items-center rounded-lg bg-brand text-ink"><Clapperboard size={19} /></span><span>Movie<span className="text-brand-light">Hub</span></span></Link><div><h1 className="mb-2 font-display text-4xl">{title}</h1><p className="text-muted">{subtitle}</p></div>{children}{footer}</section></div> }

export function LoginPage() {
  const { login } = useAuth(); const navigate = useNavigate(); const location = useLocation(); const [form, setForm] = useState({ email: '', password: '' }); const [error, setError] = useState(''); const [busy, setBusy] = useState(false)
  async function submit(event) { event.preventDefault(); setBusy(true); setError(''); try { await login(form); navigate(location.state?.from || '/', { replace: true }) } catch (err) { setError(getApiErrorMessage(err)) } finally { setBusy(false) } }
  return <AuthFrame title="Welcome back" subtitle="Your watchlist is waiting." footer={<p className="text-sm text-muted">New to MovieHub? <Link className="text-brand-light hover:text-copy" to="/register">Create an account</Link></p>}><form className="grid gap-4" onSubmit={submit}>{error && <p className="rounded-md bg-danger/10 px-3 py-2.5 text-sm text-[#ff9993]" role="alert">{error}</p>}<label className={label}>Email<input className={input} type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label><label className={label}>Password<input className={input} type="password" autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></label><button className={button} disabled={busy}>{busy ? 'Signing in…' : 'Log in'}</button></form></AuthFrame>
}

export function RegisterPage() {
  const navigate = useNavigate(); const [form, setForm] = useState({ name: '', email: '', password: '' }); const [error, setError] = useState(''); const [notice, setNotice] = useState(''); const [busy, setBusy] = useState(false)
  async function submit(event) { event.preventDefault(); setBusy(true); setError(''); try { await authService.register(form); setNotice('Your account is ready. You can log in now.'); setTimeout(() => navigate('/login'), 900) } catch (err) { setError(getApiErrorMessage(err)) } finally { setBusy(false) } }
  return <AuthFrame title="Your next scene starts here" subtitle="Create a MovieHub account to save titles and share reviews." footer={<p className="text-sm text-muted">Already a member? <Link className="text-brand-light hover:text-copy" to="/login">Log in</Link></p>}><form className="grid gap-4" onSubmit={submit}>{error && <p className="rounded-md bg-danger/10 px-3 py-2.5 text-sm text-[#ff9993]" role="alert">{error}</p>}{notice && <p className="text-sm text-success">{notice}</p>}<label className={label}>Name<input className={input} autoComplete="name" minLength="2" maxLength="80" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label><label className={label}>Email<input className={input} type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label><label className={label}>Password<input className={input} type="password" autoComplete="new-password" minLength="8" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></label><button className={button} disabled={busy}>{busy ? 'Creating account…' : 'Create account'}</button></form></AuthFrame>
}
