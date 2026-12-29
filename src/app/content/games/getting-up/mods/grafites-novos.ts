import type { ModDetails } from '../../../models';
import { DOWNLOAD_STEP, PYTHON_PROBLEM, REPLACE_ISO_STEP } from '../../shared-steps';

export const DETAILS: ModDetails = {
  showcase: 'graffiti',
  description: [
    'O blackbook do Trane ganhou 87 Pieces, os grafites principais das missões: 11 Throw-ups, 27 Wildstyles, 26 Murais e 23 Roll-ups. Eles entram no fim de cada lista, em todas as fases, e ficam liberados desde a missão 1.',
    'Na parede, os novos ocupam a mesma área dos originais, na versão normal e na grande (Go Big).',
    'Copiar só as texturas para a ISO não funciona: cada grafite também precisa entrar no blackbook, no índice de arquivos e na lista de cada fase. O script faz essa parte.',
  ],
  runsOn: 'PCSX2',
  space: '2,1 GB livres',
  gallery: [
    {
      media: 'getting-up/grafites-novos/no-jogo/wildstyle-magma',
      caption: 'Magma',
      alt: 'Grafite Magma pintado em uma parede do jogo',
    },
    {
      media: 'getting-up/grafites-novos/no-jogo/mural-daniel-lobo',
      caption: 'Daniel lobo',
      alt: 'Grafite Daniel lobo pintado em uma parede do jogo',
    },
    {
      media: 'getting-up/grafites-novos/no-jogo/mural-gorila-rei',
      caption: 'Gorila rei',
      alt: 'Grafite Gorila rei pintado em uma parede do jogo',
    },
    {
      media: 'getting-up/grafites-novos/no-jogo/wildstyle-sfc-coroa',
      caption: 'SFC coroa',
      alt: 'Grafite SFC coroa pintado em uma parede do jogo',
    },
    {
      media: 'getting-up/grafites-novos/no-jogo/mural-fenix-sfc',
      caption: 'Fênix SFC',
      alt: 'Grafite Fênix SFC pintado em uma parede do jogo',
    },
    {
      media: 'getting-up/grafites-novos/no-jogo/mural-tomazi-tricolor',
      caption: 'Tomazi tricolor',
      alt: 'Grafite Tomazi tricolor pintado em uma parede do jogo',
    },
    {
      media: 'getting-up/grafites-novos/no-jogo/wildstyle-synthwave',
      caption: 'Synthwave',
      alt: 'Grafite Synthwave pintado em uma parede do jogo',
    },
    {
      media: 'getting-up/grafites-novos/no-jogo/wildstyle-daniel-tomazi',
      caption: 'Daniel Tomazi',
      alt: 'Grafite Daniel Tomazi pintado em uma parede do jogo',
    },
    {
      media: 'getting-up/grafites-novos/no-jogo/mural-astronauta',
      caption: 'Astronauta',
      alt: 'Grafite Astronauta pintado em uma parede do jogo',
    },
    {
      media: 'getting-up/grafites-novos/no-jogo/wildstyle-trane-acido',
      caption: 'Trane ácido',
      alt: 'Grafite Trane ácido pintado em uma parede do jogo',
    },
  ],
  requirements: [
    'ISO original da versão americana (NTSC-U, **SLUS-21032**), sem modificações',
    'Python 3, testado no Windows',
    'Cerca de 2,1 GB livres',
  ],
  tests: [
    {
      subject: 'Texturas gravadas na ISO e listas das 47 fases',
      status: 'passed',
      detail: 'Conferido por script',
    },
    {
      subject: 'Abrir o blackbook e equipar os grafites',
      status: 'passed',
      detail: 'No PCSX2',
    },
    {
      subject: 'Pintar na parede, no tamanho certo',
      status: 'partial',
      detail: 'Com 10 grafites, 5 Murais e 5 Wildstyles, no PCSX2',
    },
    { subject: 'PlayStation 2 real', status: 'untested', detail: 'Ainda não testado' },
  ],
  iso: {
    region: 'Americana',
    serial: 'SLUS-21032',
    sha256: '10861b40d02d726cc36a582b1b04fb318fd912aaf5b726873931cbc297a2b15a',
  },
  steps: [
    DOWNLOAD_STEP,
    {
      title: 'Crie a ISO com o mod',
      blocks: [
        {
          kind: 'list',
          items: [
            'Abra a pasta `Mod-Grafites-Novos/Arquivos/ferramentas`.',
            'Clique na barra de endereço da pasta, digite `cmd` e aperte Enter.',
            'Preencha os caminhos abaixo e rode o comando.',
          ],
        },
        {
          kind: 'command',
          command: {
            script: 'aplicar_mod.py',
            fields: [
              { label: 'Sua ISO original', value: 'C:\\Jogos\\Getting Up.iso', extension: '.iso' },
              {
                label: 'Nova ISO, com o mod',
                value: 'C:\\Jogos\\Getting Up - Grafites Novos.iso',
                extension: '.iso',
              },
            ],
          },
        },
        {
          kind: 'text',
          text: 'Quando aparecer uma linha começando com `ok`, a nova ISO está pronta. A original fica intacta.',
        },
      ],
    },
    REPLACE_ISO_STEP,
    {
      title: 'Abra no PCSX2',
      blocks: [
        {
          kind: 'note',
          text: 'O save do memory card continua valendo, mas **não use savestates** feitos sem o mod.',
        },
      ],
    },
    {
      title: 'Equipe os grafites',
      blocks: [
        {
          kind: 'list',
          items: [
            'Em **Mission Select**, escolha a missão e confirme. O jogo volta o blackbook para o padrão nesse momento.',
            'Depois disso, aperte **○ (Black Book)** e entre em **Pieces**.',
            'Escolha um dos quatro espaços, o tipo e o grafite. Os novos ficam no fim de cada lista.',
            'Volte e comece a fase.',
          ],
        },
      ],
    },
  ],
  problems: [
    PYTHON_PROBLEM,
    {
      question: 'Aparece "O arquivo de saida ja existe"',
      answer: 'Escolha outro nome para a nova ISO.',
    },
    {
      question: 'Aparece `AssertionError` ou outro erro',
      answer:
        'A ISO deve ser de outra versão, estar comprimida ou já modificada. Confira o arquivo no verificador desta página.',
    },
    {
      question: 'Aparece "This graffiti discipline is not available"',
      answer:
        'É do próprio jogo: algumas missões não liberam todos os tipos. A missão 1, por exemplo, não aceita Roll-ups.',
    },
    {
      question: 'Um espaço do blackbook não muda',
      answer:
        'É do próprio jogo: algumas fases travam um espaço por causa da história. O mod **10 Grafites por Fase** libera.',
    },
  ],
  uninstall:
    'Volte a usar a ISO original. Antes, troque os grafites novos equipados por originais e salve; a volta com eles equipados não foi testada. Faça a mesma troca antes de atualizar de uma versão anterior do mod, porque alguns grafites mudaram de tipo ou saíram.',
  files: [
    { path: 'texturas/', description: 'Os grafites no formato do jogo (.st2)' },
    { path: 'pieces.json', description: 'Lista dos Pieces e suas cores de tinta escorrida' },
    { path: 'ferramentas/aplicar_mod.py', description: 'Coloca os grafites na ISO' },
    {
      path: 'ferramentas/pak.py e ferramentas/hdr.py',
      description: 'Leem e remontam os pacotes .pak',
    },
  ],
  repositoryPath: 'Jogos/Marc-Eckos-Getting-Up-PS2/Mods/Mod-Grafites-Novos',
};
