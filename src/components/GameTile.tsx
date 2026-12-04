import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Game } from '@/data/games';
export default function GameTile({ g, big }: { g: Game; big?: boolean }) {
  const t = useTranslations('common');
  return (
    <Link href={`/games/${g.slug}`} className={'t' + (big ? ' big' : '')} style={{ background: g.color }}>
      <span className="ck">✔ 9K</span><span className="ag">{g.age}+</span>
      <span title={t('verified')}>{g.emoji}</span><div className="nm">{g.name}</div>
    </Link>
  );
}
