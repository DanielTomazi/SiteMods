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
      summary: 'Acrescenta 87 grafites inéditos ao blackbook do Trane e mantém todos os originais.',
      image: 'getting-up/grafites-novos/no-jogo/wildstyle-magma',
      download: DOWNLOADS['getting-up/grafites-novos'],
    },
    {
      slug: 'dez-grafites-por-fase',
      name: '10 Grafites por Fase',
      summary: 'Libera o grafite travado pela missão e deixa levar até 10 por fase, em vez de 4.',
      image: 'getting-up/dez-grafites-por-fase/pagina-2',
      download: DOWNLOADS['getting-up/dez-grafites-por-fase'],
    },
    {
      slug: 'graficos-remasterizados',
      name: 'Gráficos Remasterizados',
      summary: 'Refaz as texturas do jogo e acrescenta luz, sombra e reflexos novos, em 16:9.',
      image: 'getting-up/graficos-remasterizados/tela-cheia',
      download: DOWNLOADS['getting-up/graficos-remasterizados'],
    },
  ],
};
