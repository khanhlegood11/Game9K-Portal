'use client';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
const LABEL: Record<string, string> = { vi:'Tiếng Việt', en:'English', fr:'Français', ja:'日本語', zh:'中文', ko:'한국어', ru:'Русский' };
export default function Header() {
  const t = useTranslations('common');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  return (
    <header className="top">
      <Link href="/" className="logo">GAME<b>9K</b></Link>
      <select aria-label="Language" value={locale} onChange={(e) => router.replace(pathname, { locale: e.target.value })}>
        {routing.locales.map((l) => <option key={l} value={l}>{LABEL[l]}</option>)}
      </select>
      <button className="btn" style={{ padding: '9px 18px' }}>{t('login')}</button>
    </header>
  );
}
