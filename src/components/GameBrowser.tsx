'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { AGES, CATS, games, type Cat } from '@/data/games';
import GameTile from './GameTile';
export default function GameBrowser() {
  const t = useTranslations();
  const [cat, setCat] = useState<Cat | 'all'>('all');
  const [age, setAge] = useState<number>(0);
  const [q, setQ] = useState('');
  const list = games.filter((g) => (cat === 'all' || g.cat === cat) && (!age || g.age === age) && g.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <input className="top-search" style={{ width: '100%', maxWidth: 520, border: '2px solid var(--line)', background: 'var(--panel)', color: 'var(--tx)', borderRadius: 99, padding: '10px 18px', margin: '8px 0' }}
        placeholder={t('common.search')} value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="pills">{(['all', ...CATS] as const).map((c) => (
        <button key={c} className={'pill' + (cat === c ? ' on' : '')} onClick={() => setCat(c)}>{t('cat.' + c)}</button>))}</div>
      <div className="pills">{[0, ...AGES].map((a) => (
        <button key={a} className={'pill' + (age === a ? ' on' : '')} onClick={() => setAge(a)}>{a ? a + '+' : t('common.allAges')}</button>))}</div>
      <div className="grid">{list.length ? list.map((g) => <GameTile key={g.slug} g={g} big={g.featured && cat === 'all' && !age && !q} />) : <p className="mut">{t('common.empty')}</p>}</div>
    </>
  );
}
