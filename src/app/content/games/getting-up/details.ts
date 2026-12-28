import type { GameDetails } from '../../models';

export const DETAILS: GameDetails = {
  about: [
    'Você é Trane, um jovem grafiteiro que quer deixar seu nome por toda a cidade de New Radius, governada por uma prefeitura corrupta que persegue os artistas de rua.',
    'O jogo mistura escalada, combate, furtividade e, claro, grafite: os desenhos ficam no blackbook, o caderno do Trane.',
  ],
  facts: [
    { label: 'Estúdio', value: 'The Collective' },
    { label: 'Publicação', value: 'Atari' },
    { label: 'Lançamento', value: 'Fevereiro de 2006' },
    { label: 'Versão usada', value: 'Americana, SLUS-21032' },
  ],
  screens: [
    {
      media: 'getting-up/screens/trem',
      caption: 'Grafite no trem',
      alt: 'Trane grafitando um vagão',
    },
    {
      media: 'getting-up/screens/escalada',
      caption: 'Escalada',
      alt: 'Trane pendurado em um prédio',
    },
    { media: 'getting-up/screens/combate', caption: 'Combate', alt: 'Trane lutando na chuva' },
    {
      media: 'getting-up/screens/furtividade',
      caption: 'Furtividade',
      alt: 'Trane escondido de um guarda',
    },
  ],
  screensNote: 'As telas são da versão de PC.',
  credits: [
    { label: 'Página na Steam', url: 'https://store.steampowered.com/app/260190' },
    { label: 'Capa: ps2-covers', url: 'https://github.com/xlenore/ps2-covers' },
  ],
  rights: 'Direitos dos respectivos titulares.',
  repositoryPath: 'Jogos/Marc-Eckos-Getting-Up-PS2',
};
