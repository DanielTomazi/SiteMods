import { DOWNLOADS } from '../../downloads.generated';
import type { GameSummary } from '../../models';

export const HARRY_POTTER: GameSummary = {
  slug: 'harry-potter',
  title: "Harry Potter and the Sorcerer's Stone",
  shortTitle: 'Harry Potter',
  console: 'ps2',
  year: 2003,
  cover: 'harry-potter/cover',
  backdrop: 'harry-potter/backdrop',
  mods: [
    {
      slug: 'graficos-hd',
      name: 'Gráficos HD',
      summary: 'Refaz em alta resolução as texturas de personagens, cenários, feitiços e menus.',
      image: 'harry-potter/graficos-hd/dormitorio-depois',
      download: DOWNLOADS['harry-potter/graficos-hd'],
    },
  ],
};
