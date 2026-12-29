import { BULLY } from './games/bully/summary';
import { GETTING_UP } from './games/getting-up/summary';
import { HARRY_POTTER } from './games/harry-potter/summary';
import { YU_GI_OH_GX } from './games/yu-gi-oh-gx/summary';
import type {
  ConsoleId,
  Game,
  GameDetails,
  GameSlug,
  GameSummary,
  Mod,
  ModDetails,
} from './models';

export const GAMES: readonly GameSummary[] = [BULLY, GETTING_UP, HARRY_POTTER, YU_GI_OH_GX];

/** O texto completo de cada jogo e de cada mod só é baixado quando a página é aberta. */
const GAME_LOADERS: Record<GameSlug, () => Promise<{ DETAILS: GameDetails }>> = {
  'getting-up': () => import('./games/getting-up/details'),
  'harry-potter': () => import('./games/harry-potter/details'),
  bully: () => import('./games/bully/details'),
  'yu-gi-oh-gx': () => import('./games/yu-gi-oh-gx/details'),
};

const MOD_LOADERS: Record<string, () => Promise<{ DETAILS: ModDetails }>> = {
  'getting-up/grafites-novos': () => import('./games/getting-up/mods/grafites-novos'),
  'getting-up/dez-grafites-por-fase': () => import('./games/getting-up/mods/dez-grafites-por-fase'),
  'getting-up/graficos-remasterizados': () =>
    import('./games/getting-up/mods/graficos-remasterizados'),
  'harry-potter/graficos-hd': () => import('./games/harry-potter/mods/graficos-hd'),
  'bully/menu-de-personagens': () => import('./games/bully/mods/menu-de-personagens'),
  'yu-gi-oh-gx/novas-areas': () => import('./games/yu-gi-oh-gx/mods/novas-areas'),
  'yu-gi-oh-gx/exame-de-admissao': () => import('./games/yu-gi-oh-gx/mods/exame-de-admissao'),
  'yu-gi-oh-gx/tres-copias-de-cada-carta': () =>
    import('./games/yu-gi-oh-gx/mods/tres-copias-de-cada-carta'),
  'yu-gi-oh-gx/todos-os-packs-na-loja': () =>
    import('./games/yu-gi-oh-gx/mods/todos-os-packs-na-loja'),
};

export const MOD_COUNT = GAMES.reduce((total, game) => total + game.mods.length, 0);

export function gamesFor(console: ConsoleId): readonly GameSummary[] {
  return GAMES.filter((game) => game.console === console);
}

export function findGame(slug: string): GameSummary | undefined {
  return GAMES.find((game) => game.slug === slug);
}

export async function loadGame(slug: string): Promise<Game | undefined> {
  const summary = findGame(slug);
  if (!summary) return undefined;
  const { DETAILS } = await GAME_LOADERS[summary.slug]();
  return { ...summary, ...DETAILS };
}

export async function loadMod(gameSlug: string, modSlug: string): Promise<Mod | undefined> {
  const summary = findGame(gameSlug)?.mods.find((mod) => mod.slug === modSlug);
  const loader = MOD_LOADERS[`${gameSlug}/${modSlug}`];
  if (!summary || !loader) return undefined;
  const { DETAILS } = await loader();
  return { ...summary, ...DETAILS };
}
