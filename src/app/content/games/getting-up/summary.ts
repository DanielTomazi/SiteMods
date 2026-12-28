import { DOWNLOADS } from '../../downloads.generated';
import type { GameSummary } from '../../models';

export const GETTING_UP: GameSummary = {
  slug: 'getting-up',
  title: "Marc Ecko's Getting Up: Contents Under Pressure",
  shortTitle: 'Getting Up',
  console: 'ps2',
  year: 2006,
  cover: 'getting-up/cover',
  backdrop: 'getting-up/backdrop',
  mods: [
    {
      slug: 'grafites-novos',
      name: 'Grafites Novos',
      summary: 'Acrescenta 39 grafites inéditos ao blackbook do Trane e mantém todos os originais.',
      image: 'getting-up/grafites-novos/copacabana',
      download: DOWNLOADS['getting-up/grafites-novos'],
    },
  ],
};
