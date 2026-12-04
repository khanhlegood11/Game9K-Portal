import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { games, gameText } from '@/data/games';
import GameTile from '@/components/GameTile';
import GamePlayer from '@/components/GamePlayer';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => games.map((g) => ({ locale, slug: g.id })));
}
export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const g = games.find((x) => x.id === slug);
  return { title: g ? `${gameText(g, 'title', locale)} — Game9K` : 'Game9K' };
}
export default async function GamePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const g = games.find((x) => x.id === slug);
  if (!g) notFound();
  const common = await getTranslations('common');
  const hub = await getTranslations('hub');
  const title = gameText(g, 'title', locale);
  const related = games.filter((x) => x.genre === g.genre && x.id !== g.id).concat(games.filter((x) => x.genre !== g.genre)).slice(0, 6);
  return <>
    <p><Link href="/" className="mut">← {common('back')}</Link></p>
    <h1>{title}</h1><p className="mut">{gameText(g, 'description', locale)}</p>
    <GamePlayer game={g} title={title} />
    <h2>{hub('controls')}</h2><p className="mut">{gameText(g, 'controls', locale)}</p>
    <h2>{common('related')}</h2><div className="game-grid">{related.map((x) => <GameTile key={x.id} g={x} />)}</div>
  </>;
}
