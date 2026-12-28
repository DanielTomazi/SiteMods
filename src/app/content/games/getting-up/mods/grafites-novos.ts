import type { ModDetails } from '../../../models';
import { DOWNLOAD_STEP, PYTHON_PROBLEM, REPLACE_ISO_STEP } from '../../shared-steps';

export const DETAILS: ModDetails = {
  showcase: 'graffiti',
  description: [
    'O blackbook do Trane ganhou 27 Pieces, os grafites principais das missões, e 12 artes de Freeform. Eles entram no fim de cada lista, em todas as fases, e os Pieces ficam liberados desde a missão 1.',
    'Copiar só as texturas para a ISO não funciona: cada grafite também precisa entrar no blackbook, no índice de arquivos e na lista de cada fase. O script faz essa parte.',
  ],
  runsOn: 'PCSX2',
  space: '2,1 GB livres',
  gallery: [
    {
      media: 'getting-up/grafites-novos/copacabana',
      caption: 'Copacabana, pintado em uma fase',
      alt: 'Grafite Copacabana em uma parede de tijolos',
    },
    {
      media: 'getting-up/grafites-novos/lava',
      caption: 'Lava, pintado em uma fase',
      alt: 'Grafite Lava em uma parede de tijolos',
    },
    {
      media: 'getting-up/grafites-novos/procurado',
      caption: 'WANTED TRANE, colado em um muro',
      alt: 'Cartaz de procurado do Trane em um muro do jogo',
    },
    {
      media: 'getting-up/grafites-novos/blackbook-murais',
      caption: 'Murais no blackbook',
      alt: 'Quatro páginas do blackbook com os murais novos',
    },
    {
      media: 'getting-up/grafites-novos/blackbook-throw-ups',
      caption: 'Throw-ups no blackbook',
      alt: 'Cinco páginas do blackbook com os throw-ups novos',
    },
    {
      media: 'getting-up/grafites-novos/blackbook-wildstyle',
      caption: 'Wildstyle no blackbook',
      alt: 'Cinco páginas do blackbook com os wildstyles novos',
    },
    {
      media: 'getting-up/grafites-novos/blackbook-roll-ups',
      caption: 'Roll-ups no blackbook',
      alt: 'Quatro páginas do blackbook com os roll-ups novos',
    },
  ],
  requirements: [
    'ISO original da versão americana (NTSC-U, **SLUS-21032**), sem modificações',
    'Python 3, testado no Windows',
    'Cerca de 2,1 GB livres',
  ],
  tests: [
    {
      subject: 'Grafites novos aparecem e podem ser equipados no blackbook',
      status: 'passed',
      detail: 'Nos 5 tipos de Piece e no spray do Freeform, no PCSX2',
    },
    {
      subject: 'Pintar em uma fase',
      status: 'partial',
      detail: 'Com Lava, Copacabana e Procurado, no PCSX2',
    },
    { subject: 'Pôsteres do Freeform', status: 'untested', detail: 'Ainda não conferidos no jogo' },
    { subject: 'PlayStation 2 real', status: 'untested', detail: 'Ainda não testado' },
  ],
  iso: {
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
        {
          kind: 'text',
          text: 'Os extras de Freeform ficam nas últimas páginas de **Aerosol** e **Posters**.',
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
      question: 'Um espaço do blackbook não muda',
      answer: 'É do próprio jogo: algumas fases travam um espaço por causa da história.',
    },
  ],
  uninstall:
    'Volte a usar a ISO original. Antes, troque os grafites novos equipados por originais e salve; a volta com eles equipados não foi testada.',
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
