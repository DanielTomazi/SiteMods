import type { GameDetails } from '../../models';

export const DETAILS: GameDetails = {
  about: [
    'Você é Jimmy Hopkins, um adolescente problemático deixado no internato Bullworth Academy. Para sobreviver ao ano letivo, ele enfrenta valentões, lida com as panelinhas da escola e tenta conquistar o respeito de todas.',
    'Entre uma missão e outra, dá para assistir às aulas (que são minijogos), aprontar pelos corredores e explorar a cidade. Na América do Norte o jogo saiu só como Bully; na Europa, como Canis Canem Edit, o lema da escola.',
  ],
  facts: [
    { label: 'Estúdio', value: 'Rockstar Vancouver' },
    { label: 'Publicação', value: 'Rockstar Games' },
    { label: 'Lançamento', value: 'Outubro de 2006' },
    { label: 'Versão usada', value: 'Americana, SLUS-21269' },
  ],
  screens: [
    {
      media: 'bully/screens/academia',
      caption: 'Bullworth Academy',
      alt: 'Jimmy em frente à Bullworth Academy',
    },
    { media: 'bully/screens/quimica', caption: 'Aula de química', alt: 'Jimmy na aula de química' },
    {
      media: 'bully/screens/corredor',
      caption: 'Corredor da escola',
      alt: 'Monitor no corredor enquanto Jimmy se esconde em um armário',
    },
    {
      media: 'bully/screens/parque',
      caption: 'Parque de diversões',
      alt: 'Jimmy em uma barraca de tiro no parque',
    },
  ],
  screensNote:
    'As telas são da Scholarship Edition, com gráficos melhores que os do PS2. O mod é para a versão original.',
  credits: [
    { label: 'Página na Steam', url: 'https://store.steampowered.com/app/12200' },
    { label: 'Capa: ps2-covers', url: 'https://github.com/xlenore/ps2-covers' },
  ],
  rights: 'Direitos da Rockstar Games.',
  repositoryPath: 'Jogos/Bully-Canis-Canem-Edit-PS2',
};
