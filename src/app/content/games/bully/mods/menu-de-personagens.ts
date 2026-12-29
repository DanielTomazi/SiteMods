import type { ModDetails } from '../../../models';
import { DOWNLOAD_STEP, PYTHON_PROBLEM, REPLACE_ISO_STEP } from '../../shared-steps';

export const DETAILS: ModDetails = {
  showcase: 'characters',
  description: [
    'Com um atalho no controle, um menu abre no meio do jogo e você troca o Jimmy por qualquer um dos 234 personagens: alunos, professores, moradores da cidade e até animais.',
    'O personagem escolhido anda, corre, briga e entra nos prédios. As cenas do jogo continuam mostrando o Jimmy.',
  ],
  runsOn: 'PCSX2',
  space: '4,7 GB livres',
  gallery: [
    {
      media: 'bully/menu-de-personagens/menu-gary',
      caption: 'Menu com o Gary',
      alt: 'Menu de personagens com o Gary em uso',
    },
    {
      media: 'bully/menu-de-personagens/menu-miss-peabody',
      caption: 'Menu com a Miss Peabody',
      alt: 'Menu de personagens com a Miss Peabody em uso',
    },
    {
      media: 'bully/menu-de-personagens/menu-pitbull',
      caption: 'Menu com o pitbull',
      alt: 'Menu de personagens com o pitbull em uso',
    },
    {
      media: 'bully/menu-de-personagens/gary',
      caption: 'Gary no lugar do Jimmy',
      alt: 'Gary de frente no pátio da escola',
    },
    {
      media: 'bully/menu-de-personagens/peanut',
      caption: 'Peanut no lugar do Jimmy',
      alt: 'Peanut de frente no pátio da escola',
    },
    {
      media: 'bully/menu-de-personagens/mumia',
      caption: 'Pedro vestido de múmia',
      alt: 'Pedro com a fantasia de múmia no pátio da escola',
    },
  ],
  requirements: [
    'ISO original da versão americana (NTSC-U, **SLUS-21269**), sem modificações',
    'Python 3, testado no Windows',
    'Cerca de 4,7 GB livres',
  ],
  tests: [
    {
      subject: 'Trocar para cada um dos 234 personagens',
      status: 'passed',
      detail: 'No PCSX2, no começo do jogo',
    },
    {
      subject: 'Andar, correr, brigar e entrar na escola e no dormitório',
      status: 'partial',
      detail: 'Com alguns personagens',
    },
    {
      subject: 'Andar de bicicleta',
      status: 'partial',
      detail: 'Com Gary, Hector, Edna e Pitbull',
    },
    {
      subject: 'Terminar a primeira missão e começar a segunda',
      status: 'partial',
      detail: 'Com Gary, Freeley e Dr. Bambillo',
    },
    {
      subject: 'Falhar em uma missão e tentar de novo',
      status: 'partial',
      detail: 'Com Gary',
    },
    {
      subject: 'Demais missões, aulas e minijogos',
      status: 'untested',
      detail: 'Ainda não testado',
    },
    {
      subject: 'Salvar e carregar no memory card',
      status: 'untested',
      detail: 'Ainda não testado',
    },
    { subject: 'PlayStation 2 real', status: 'untested', detail: 'Ainda não testado' },
  ],
  iso: {
    region: 'Americana',
    serial: 'SLUS-21269',
    sha256: '6c95edf7803aa79fdc816295cf2e03066599a6693f7d543fbcdb78d1d1128d5e',
  },
  steps: [
    DOWNLOAD_STEP,
    {
      title: 'Crie a ISO com o mod',
      blocks: [
        {
          kind: 'list',
          items: [
            'Abra a pasta `Mod-Menu-de-Personagens/Arquivos/ferramentas`.',
            'Clique na barra de endereço da pasta, digite `cmd` e aperte Enter.',
            'Preencha os caminhos abaixo e rode o comando.',
          ],
        },
        {
          kind: 'command',
          command: {
            script: 'aplicar_mod.py',
            fields: [
              { label: 'Sua ISO original', value: 'C:\\Jogos\\Bully.iso', extension: '.iso' },
              {
                label: 'Nova ISO, com o mod',
                value: 'C:\\Jogos\\Bully - Menu de Personagens.iso',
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
          text: '**Não use savestates** feitos sem o mod: neles o menu não aparece. Antes de usar um save importante do memory card, faça uma cópia dele.',
        },
        {
          kind: 'text',
          text: 'Com o controle do Jimmy na mão, segure **L1** e aperte **↑** no direcional.',
        },
      ],
    },
  ],
  controls: [
    { buttons: ['L1', 'up'], action: 'Abre o menu' },
    { buttons: ['left', 'right'], action: 'Muda de categoria' },
    { buttons: ['up', 'down'], action: 'Muda de personagem' },
    { buttons: ['cross'], action: 'Usa o personagem' },
    { buttons: ['triangle'], action: 'Volta a ser o Jimmy' },
    { buttons: ['circle'], action: 'Fecha o menu' },
  ],
  notes: {
    title: 'O que esperar',
    items: [
      'O menu não abre durante cenas e minijogos.',
      'Nas narrações, você vira o Jimmy por alguns segundos. O personagem volta sozinho.',
      'Quando o jogo troca a roupa do Jimmy, ele aparece de novo. Abra o menu e escolha outra vez.',
      'Animais são baixos e ficam no canto de baixo da tela ou fora dela.',
    ],
  },
  problems: [
    PYTHON_PROBLEM,
    {
      question: 'O script diz que a saída já existe',
      answer: 'Escolha outro nome para a nova ISO.',
    },
    {
      question: 'O script recusa a ISO',
      answer:
        'Ela deve ser de outra versão, estar comprimida ou já modificada. Confira o arquivo no verificador desta página.',
    },
    {
      question: 'O menu não abre',
      answer: 'Segure L1 **antes** de apertar ↑ e confira se não abriu um savestate antigo.',
    },
  ],
  uninstall: 'Volte a usar a ISO original.',
  files: [
    { path: 'menu.lua', description: 'Código do menu, com a lista de personagens' },
    { path: 'menu.lur', description: 'O mesmo código compilado, que vai para a ISO' },
    { path: 'ferramentas/aplicar_mod.py', description: 'Coloca o menu na ISO' },
  ],
  repositoryPath: 'Jogos/Bully-Canis-Canem-Edit-PS2/Mods/Mod-Menu-de-Personagens',
};
