import { Languages } from 'lucide-react'
import { useLanguage } from '../../i18n'

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage()
  return <label className="flex items-center gap-1.5 px-2 py-2 text-sm text-muted transition-colors hover:text-copy"><Languages size={16} /><span className="sr-only">{t('common.language')}</span><select className="bg-transparent text-inherit outline-none" value={language} onChange={(event) => setLanguage(event.target.value)}><option value="km">ខ្មែរ</option><option value="en">English</option></select></label>
}
