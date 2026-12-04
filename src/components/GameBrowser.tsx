'use client';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { games, genres, gameText } from '@/data/games';
import GameTile from './GameTile';

export default function GameBrowser() {
  const t = useTranslations('hub');
  const common = useTranslations('common');
  const locale = useLocale();
  const [cat, setCat] = useState<string>('all');
  const [q, setQ] = useState('');
  const list = games.filter((g) => (cat === 'all' || g.genre === cat) && `${g.title} ${gameText(g, 'title', locale)} ${g.genre}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <>
      <div className="hub-intro"><h1>{t('headline')}</h1><p>{t('intro')}</p></div>
      <div className="catalog-title"><h2>{t('explore')}</h2><p>{t('filter')}</p></div>
      <input className="catalog-search" type="search" aria-label={common('search')} placeholder={common('search')} value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="pills">{['all', ...genres].map((c) => (
        <button key={c} className={'pill' + (cat === c ? ' on' : '')} aria-pressed={cat === c} onClick={() => setCat(c)}>{t(`genre.${c}`)}</button>))}</div>
      <div className="game-grid">{list.length ? list.map((g) => <GameTile key={g.id} g={g} />) : <p className="mut">{common('empty')}</p>}</div>
      <p className="source-note">{t('source')} <a href="https://github.com/khanhlegood11/opengame" target="_blank" rel="noopener noreferrer">OpenGame</a>. {t('connection')}</p>
    </>
  );
}
