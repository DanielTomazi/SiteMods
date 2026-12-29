import type { InstallStep, ModDetails } from '../../models';
import { DOWNLOAD_STEP, PYTHON_PROBLEM } from '../shared-steps';

/** Trechos iguais nos quatro mods do jogo. */

export const ISO: ModDetails['iso'] = {
  region: 'Europeia',
  serial: 'SLES-55017',
  sha256: '8e645303a6b1ea6878a09ff823f6eca85491adf87ea3c6b227c0427e387b5f4d',
  note: 'O verificador só reconhece a ISO original. A que já tem outro mod deste jogo também serve, mas aparece como diferente.',
};

export const SPACE = '1,5 GB livres';

export const REQUIREMENTS = {
  iso: 'ISO da versão europeia (PAL, **SLES-55017**), original ou com os outros mods deste jogo',
  python: '[Python 3](https://www.python.org/downloads/), testado no Windows',
  libraries: 'Os pacotes **numpy** e **Pillow** (10.1 ou mais novo) do Python',
  space: 'Cerca de 1,5 GB livres, se for criar uma cópia da ISO',
} as const;

const INSTALL_LIBRARIES = 'python -m pip install --upgrade numpy pillow';

export const DOWNLOAD_WITH_LIBRARIES_STEP: InstallStep = {
  ...DOWNLOAD_STEP,
  blocks: [
    ...DOWNLOAD_STEP.blocks,
    { kind: 'text', text: 'Instale também o numpy e o Pillow. No `cmd`, rode:' },
    { kind: 'code', label: 'Bibliotecas', code: INSTALL_LIBRARIES },
  ],
};

/** Passo que aplica o mod, em uma cópia da ISO ou nela mesma. */
export function applyStep(folder: string, isoSuffix: string, order: string): InstallStep {
  return {
    title: 'Aplique o mod',
    blocks: [
      {
        kind: 'list',
        items: [
          'Feche o emulador.',
          `Abra a pasta \`${folder}/Arquivos/ferramentas\`.`,
          'Clique na barra de endereço da pasta, digite `cmd` e aperte Enter.',
          'Preencha os caminhos abaixo e rode o comando. A ISO de entrada fica intacta.',
        ],
      },
      {
        kind: 'command',
        command: {
          script: 'aplicar_mod.py',
          fields: [
            { label: 'Sua ISO', value: 'C:\\Jogos\\Tag Force.iso', extension: '.iso' },
            {
              label: 'Nova ISO, com o mod',
              value: `C:\\Jogos\\Tag Force - ${isoSuffix}.iso`,
              extension: '.iso',
            },
          ],
        },
      },
      { kind: 'text', text: 'A linha `ok mod aplicado` indica que deu certo.' },
      {
        kind: 'text',
        text: 'Se preferir alterar a própria ISO, sem criar outro arquivo, informe só um caminho. É assim também que se juntam os mods, na ISO que já tem o primeiro:',
      },
      {
        kind: 'code',
        label: 'Na própria ISO',
        code: 'python aplicar_mod.py "C:\\Jogos\\Tag Force.iso"',
      },
      { kind: 'note', text: order },
    ],
  };
}

export const EXAM_LAST =
  'Para juntar mods, a ordem só importa com o **Exame de Admissão**: os mods de cartas e de packs vêm antes dele.';

export const OPEN_STEP: InstallStep = {
  title: 'Abra no PCSX2',
  blocks: [
    { kind: 'text', text: 'Abra a ISO e carregue o seu save pelo menu do jogo.' },
    {
      kind: 'note',
      text: '**Não use savestates** feitos sem o mod: eles trazem de volta o código antigo.',
    },
  ],
};

export const PROBLEMS: ModDetails['problems'] = [
  PYTHON_PROBLEM,
  {
    question: 'Aparece "Esta ISO nao e a versao esperada"',
    answer: 'A ISO é de outra região ou tem outro mod no mesmo lugar.',
  },
  {
    question: 'Aparece "Este arquivo nao e uma ISO comum"',
    answer: 'A ISO está comprimida (CHD, CSO ou GZ). Converta para ISO antes.',
  },
  {
    question: 'Aparece "sem permissao para abrir o arquivo"',
    answer: 'Feche o emulador e tente de novo.',
  },
];

export const LIBRARIES_PROBLEM = {
  question: 'Aparece "Falta o numpy ou o Pillow"',
  answer: `Rode \`${INSTALL_LIBRARIES}\` e aplique de novo.`,
} as const;

export const REMOVE =
  'Se criou uma cópia, volte a usar a ISO de antes. Se alterou a própria ISO, feche o emulador e rode `python aplicar_mod.py --remover "C:\\Jogos\\Tag Force.iso"` na pasta `ferramentas`.';

export const UNTESTED_CONSOLE = {
  subject: 'PlayStation 2 real',
  status: 'untested',
  detail: 'Ainda não testado',
} as const;

export function repositoryPath(folder: string): string {
  return `Jogos/Yu-Gi-Oh-GX-Tag-Force-Evolution-PS2/Mods/${folder}`;
}
