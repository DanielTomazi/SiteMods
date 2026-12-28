import type { GameDetails } from '../../models';

export const DETAILS: GameDetails = {
  about: [
    'Você vive o primeiro ano do Harry em Hogwarts: explora o castelo, assiste às aulas, aprende feitiços, joga quadribol e tenta descobrir quem está atrás da Pedra Filosofal.',
    'Esta é a versão da Warthog, lançada em 2003 para PlayStation 2, Xbox e GameCube.',
  ],
  facts: [
    { label: 'Estúdio', value: 'Warthog' },
    { label: 'Publicação', value: 'Electronic Arts' },
    { label: 'Lançamento', value: 'Dezembro de 2003' },
    { label: 'Versão usada', value: 'Americana, SLUS-20826' },
  ],
  screens: [
    {
      media: 'harry-potter/screens/titulo',
      caption: 'Tela de título, versão francesa',
      alt: 'Tela de título do jogo com o menu em francês',
    },
    {
      media: 'harry-potter/screens/feijoezinhos',
      caption: 'Coletando feijõezinhos',
      alt: 'Harry andando sobre um muro, com feijõezinhos pelo caminho',
    },
  ],
  credits: [
    { label: 'Capa: ps2-covers', url: 'https://github.com/xlenore/ps2-covers' },
    {
      label: 'Telas: libretro-thumbnails',
      url: 'https://github.com/libretro-thumbnails/Sony_-_PlayStation_2',
    },
  ],
  rights: 'Direitos dos respectivos titulares.',
  repositoryPath: 'Jogos/Harry-Potter-and-the-Sorcerers-Stone-PS2',
};
