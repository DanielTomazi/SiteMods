import { DOWNLOADS } from '../../downloads.generated';
import type { GameSummary } from '../../models';

export const BULLY: GameSummary = {
  slug: 'bully',
  title: 'Bully: Canis Canem Edit',
  shortTitle: 'Bully',
  console: 'ps2',
  year: 2006,
  cover: 'bully/cover',
  backdrop: 'bully/backdrop',
  mods: [
    {
      slug: 'menu-de-personagens',
      name: 'Menu de Personagens',
      summary: 'Abre um menu dentro do jogo para você jogar com 234 personagens.',
      image: 'bully/menu-de-personagens/menu-gary',
      download: DOWNLOADS['bully/menu-de-personagens'],
    },
  ],
};
