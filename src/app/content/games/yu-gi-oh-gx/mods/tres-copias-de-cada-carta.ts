import type { ModDetails } from '../../../models';
import { DOWNLOAD_STEP } from '../../shared-steps';
import {
  EXAM_LAST,
  ISO,
  OPEN_STEP,
  PROBLEMS,
  REMOVE,
  REQUIREMENTS,
  SPACE,
  UNTESTED_CONSOLE,
  applyStep,
  repositoryPath,
} from '../shared';

const FOLDER = 'Mod-3-Copias-de-Cada-Carta';

export const DETAILS: ModDetails = {
  description: [
    'O editor de deck passa a mostrar todas as cartas do jogo, cada uma com 3 cópias livres, desde o começo. Não é preciso comprar nem ganhar nenhuma.',
    'Se você tem mais de 3 cópias de uma carta, vale o número que você tem.',
    'O save não é alterado: o mod muda só a conta que o jogo faz. Sem ele, a coleção volta a ser a de antes.',
  ],
  runsOn: 'Só fora do emulador',
  space: SPACE,
  gallery: [
    {
      media: 'yu-gi-oh-gx/screens/titulo',
      caption: 'Tela de título do jogo original. Ainda não há capturas deste mod',
      alt: 'Tela de título com os personagens do anime',
    },
  ],
  requirements: [REQUIREMENTS.iso, REQUIREMENTS.python, REQUIREMENTS.space],
  tests: [
    {
      subject: 'Conta de cópias, no código do jogo',
      status: 'passed',
      detail: 'Rodado fora do emulador',
    },
    {
      subject: 'Aplicar e remover, sozinho e com outros mods',
      status: 'passed',
      detail: 'A remoção devolve a ISO idêntica',
    },
    {
      subject: 'Montar deck, duelar e salvar no PCSX2',
      status: 'untested',
      detail: 'Ainda não testado',
    },
    UNTESTED_CONSOLE,
  ],
  iso: ISO,
  steps: [
    DOWNLOAD_STEP,
    applyStep(FOLDER, '3 Copias', EXAM_LAST),
    OPEN_STEP,
    {
      title: 'Monte o deck',
      blocks: [
        {
          kind: 'text',
          text: 'Abra o editor de deck e use os filtros para achar as cartas: agora a lista tem todas elas.',
        },
      ],
    },
  ],
  notes: {
    title: 'O que não muda',
    items: [
      'A lista de cartas proibidas e limitadas do jogo continua valendo.',
      'As fichas (tokens) ficam de fora, porque não entram em deck.',
    ],
  },
  problems: [
    ...PROBLEMS,
    {
      question: 'Uma carta aceita menos de 3 no deck',
      answer: 'Ela está na lista de limitadas ou proibidas do jogo.',
    },
    {
      question: 'Os decks usam cartas que eu não tenho mais',
      answer: 'O mod foi removido. Troque essas cartas antes de duelar.',
    },
  ],
  uninstall: `Antes, deixe os seus decks só com cartas que você tem de verdade e salve. ${REMOVE}`,
  files: [
    {
      path: 'remendos.json',
      description: 'Trechos trocados no jogo: original, novo e uma nota de cada um',
    },
    { path: 'ferramentas/aplicar_mod.py', description: 'Aplica e remove o mod' },
  ],
  repositoryPath: repositoryPath(FOLDER),
};
