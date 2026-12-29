import { DOWNLOADS } from '../../downloads.generated';
import type { GameSummary } from '../../models';

export const YU_GI_OH_GX: GameSummary = {
  slug: 'yu-gi-oh-gx',
  title: 'Yu-Gi-Oh! GX Tag Force Evolution',
  shortTitle: 'Yu-Gi-Oh! GX',
  console: 'ps2',
  year: 2007,
  cover: 'yu-gi-oh-gx/cover',
  backdrop: 'yu-gi-oh-gx/backdrop',
  mods: [
    {
      slug: 'novas-areas',
      name: 'Novas Áreas',
      summary:
        'Acrescenta 104 áreas do anime ao mapa da Academia, com os personagens passando por elas.',
      image: 'yu-gi-oh-gx/novas-areas/jogo-biblioteca',
      download: DOWNLOADS['yu-gi-oh-gx/novas-areas'],
    },
    {
      slug: 'exame-de-admissao',
      name: 'Exame de Admissão',
      summary:
        'Começa a história com um duelo que decide o seu dormitório, com uniforme e quarto próprios.',
      image: 'yu-gi-oh-gx/exame-de-admissao/jogo-quarto-obelisco',
      download: DOWNLOADS['yu-gi-oh-gx/exame-de-admissao'],
    },
    {
      slug: 'tres-copias-de-cada-carta',
      name: '3 Cópias de Cada Carta',
      summary: 'Deixa 3 cópias de todas as 2.451 cartas prontas para usar no deck.',
      image: 'yu-gi-oh-gx/screens/titulo',
      download: DOWNLOADS['yu-gi-oh-gx/tres-copias-de-cada-carta'],
    },
    {
      slug: 'todos-os-packs-na-loja',
      name: 'Todos os Packs na Loja',
      summary: 'Coloca os 48 packs de cartas à venda na loja da Academia desde o começo.',
      image: 'yu-gi-oh-gx/screens/loja',
      download: DOWNLOADS['yu-gi-oh-gx/todos-os-packs-na-loja'],
    },
  ],
};
