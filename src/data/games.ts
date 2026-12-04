import catalog from '../../public/games/catalog.json';

export type GameTranslation = { title?: string; description?: string; controls?: string };
export type Game = {
  id: string;
  title: string;
  description: string;
  controls: string;
  genre: string;
  orientation: string;
  local: boolean;
  externalAssets: boolean;
  i18n: Record<string, GameTranslation>;
};
export const games: Game[] = catalog as Game[];
export const genres = ['arcade', 'puzzle', 'racing', 'shooter', 'platformer', 'simulation', 'strategy', 'story', 'horror', 'casual'] as const;
export function gameText(game: Game, field: 'title' | 'description' | 'controls', locale: string): string {
  return game.i18n[locale === 'zh' ? 'zh-CN' : locale]?.[field] || game[field];
}
export function gameUrl(game: Game): string {
  return `/games/${game.id}/index.html`;
}
export function externalUrl(game: Game): string {
  return game.local ? gameUrl(game) : `https://open-design.ai/templates/game/${game.id}/`;
}
