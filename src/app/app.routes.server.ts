import { RenderMode, ServerRoute } from '@angular/ssr';
import { GAMES } from '@content/catalog';
import { CONSOLES } from '@content/consoles';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'jogos/:gameSlug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => GAMES.map((game) => ({ gameSlug: game.slug })),
  },
  {
    path: 'jogos/:gameSlug/:modSlug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () =>
      GAMES.flatMap((game) => game.mods.map((mod) => ({ gameSlug: game.slug, modSlug: mod.slug }))),
  },
  {
    path: 'consoles/:consoleId',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => Object.keys(CONSOLES).map((consoleId) => ({ consoleId })),
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
