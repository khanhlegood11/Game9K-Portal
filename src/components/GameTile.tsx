'use client';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { gameText, gameUrl, type Game } from '@/data/games';

export default function GameTile({ g }: { g: Game }) {
  const locale = useLocale();
  const t = useTranslations('hub');
  const [preview, setPreview] = useState(false);
  function showPreview() {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.matchMedia('(hover: hover)').matches) setPreview(true);
  }
  return (
    <article className="game-card" onMouseEnter={showPreview} onMouseLeave={() => setPreview(false)} onFocus={showPreview} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPreview(false); }}>
      <div className="game-cover">
        {/* Upstream-provided cover art, also used when live preview is disabled. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/games/${g.id}/cover.webp`} alt="" loading="lazy" />
        {preview && <iframe src={gameUrl(g)} sandbox="allow-scripts allow-pointer-lock" title={gameText(g, 'title', locale)} aria-hidden="true" tabIndex={-1} />}
      </div>
      <div className="game-info"><strong>{gameText(g, 'title', locale)}</strong><span>OpenGame</span><b>{t('play')}</b></div>
      <Link className="game-card-link" href={`/games/${g.id}`} aria-label={`${t('play')} ${gameText(g, 'title', locale)}`} />
    </article>
  );
}
