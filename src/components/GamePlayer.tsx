'use client';
import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { gameUrl, externalUrl, type Game } from '@/data/games';

export default function GamePlayer({ game, title }: { game: Game; title: string }) {
  const t = useTranslations('hub');
  const [restart, setRestart] = useState(0);
  const frame = useRef<HTMLIFrameElement>(null);
  return <>
    <iframe key={restart} ref={frame} className="play-frame" src={gameUrl(game)} title={title} sandbox="allow-scripts allow-pointer-lock" allow="fullscreen" allowFullScreen />
    <p className="mut">{t('hint')}</p>
    <div className="player-actions">
      <button className="btn" onClick={() => setRestart((n) => n + 1)}>{t('restart')}</button>
      <button className="pill" onClick={() => frame.current?.requestFullscreen?.()}>{t('fullscreen')}</button>
      <a href={externalUrl(game)} target="_blank" rel="noopener noreferrer">{t('open')}</a>
      <a href={`https://github.com/khanhlegood11/opengame/tree/a5e5b2b37dfa6183779d9e14e74b8ed8e32ab5c7/templates/games/${game.id}`} target="_blank" rel="noopener noreferrer">{t('code')}</a>
    </div>
  </>;
}
