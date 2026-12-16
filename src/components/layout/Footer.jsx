import { Clapperboard } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n'

export default function Footer() {
  const { t, language } = useLanguage()
  return <footer className="mt-16 border-t border-line py-7 text-xs text-muted sm:mt-20"><div className="mx-auto flex w-[calc(100%-2rem)] max-w-[1180px] flex-col gap-2.5 sm:w-[calc(100%-3rem)] md:flex-row md:items-center md:justify-between md:gap-5"><Link className="flex items-center gap-2 text-lg font-extrabold text-copy" to="/"><span className="grid size-7 place-items-center rounded-lg bg-brand text-ink"><Clapperboard size={17} /></span><span>Movie<span className="text-brand-light">Hub</span></span></Link><p>{t('footer.attribution')}{language === 'km' && <><br />This product uses the TMDB API but is not endorsed or certified by TMDB.</>}</p><small>© {new Date().getFullYear()} MovieHub</small></div></footer>
}
