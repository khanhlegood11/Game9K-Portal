import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { games } from '@/data/games';
import GameTile from '@/components/GameTile';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => games.map((g) => ({ locale, slug: g.slug })));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = games.find((x) => x.slug === slug);
  return { title: g ? `${g.name} — Game9K` : 'Game9K' };
}
export default async function GamePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const g = games.find((x) => x.slug === slug);
  if (!g) notFound();
  const t = await getTranslations();
  const related = games.filter((x) => x.cat === g.cat && x.slug !== g.slug).concat(games.filter((x) => x.cat !== g.cat)).slice(0, 6);
  return (
    <>
      <p><Link href="/" className="mut">← {t('common.back')}</Link></p>
      <div className="hero">
        <div className="cover" style={{ background: g.color }}>{g.emoji}</div>
        <div>
          <span className="mut">{t('cat.' + g.cat)} · {t('common.age')} {g.age}+ · ✔ {t('common.verified')}</span>
          <h1>{g.name}</h1>
          <p className="mut">{t('common.xpNote')}</p>
          <button className="btn">▶ {t('common.playNow')}</button>
        </div>
      </div>
      <h2>{t('common.related')}</h2>
      <div className="grid">{related.map((x) => <GameTile key={x.slug} g={x} />)}</div>
    </>
  );
}
