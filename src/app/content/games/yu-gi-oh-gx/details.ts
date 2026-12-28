import type { GameDetails } from '../../models';

export const DETAILS: GameDetails = {
  about: [
    'O jogo se passa na Academia de Duelos do anime GX. Você monta o seu deck e enfrenta os personagens da série, com destaque para os duelos em dupla.',
    'É a versão para PlayStation 2 do GX Tag Force, do PSP. Na América do Norte, saiu em janeiro de 2008 com o nome Yu-Gi-Oh! GX: The Beginning of Destiny.',
  ],
  facts: [
    { label: 'Publicação', value: 'Konami' },
    { label: 'Gênero', value: 'Jogo de cartas' },
    { label: 'Lançamento', value: 'Dezembro de 2007, na Europa' },
    { label: 'Versão usada', value: 'Europeia, SLES-55017' },
  ],
  screens: [
    {
      media: 'yu-gi-oh-gx/screens/titulo',
      caption: 'Tela de título',
      alt: 'Tela de título com os personagens do anime',
    },
    {
      media: 'yu-gi-oh-gx/screens/loja',
      caption: 'Loja da Academia',
      alt: 'Personagens na loja de cartas da Academia',
    },
  ],
  screensNote: 'As telas estão em francês; o jogo tem vários idiomas.',
  credits: [
    { label: 'Capa: ps2-covers', url: 'https://github.com/xlenore/ps2-covers' },
    {
      label: 'Telas: libretro-thumbnails',
      url: 'https://github.com/libretro-thumbnails/Sony_-_PlayStation_2',
    },
  ],
  rights: 'Direitos da Konami e dos demais titulares.',
  repositoryPath: 'Jogos/Yu-Gi-Oh-GX-Tag-Force-Evolution-PS2',
};
