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

const FOLDER = 'Mod-Todos-os-Packs-na-Loja';

export const DETAILS: ModDetails = {
  description: [
    'Os 48 packs aparecem na loja da Academia desde o começo. Não é preciso avançar na história nem cumprir condições para liberar cada um.',
    'Os preços continuam os mesmos: você ainda paga cada pack com os DP que tem.',
    'O save não é alterado. Sem o mod, a loja volta a mostrar só o que você já tinha liberado, e as cartas compradas ficam.',
  ],
  runsOn: 'Só fora do emulador',
  space: SPACE,
  gallery: [
    {
      media: 'yu-gi-oh-gx/screens/loja',
      caption: 'Loja da Academia no jogo original. Ainda não há capturas deste mod',
      alt: 'Personagens na loja de cartas da Academia',
    },
  ],
  requirements: [REQUIREMENTS.iso, REQUIREMENTS.python, REQUIREMENTS.space],
  tests: [
    {
      subject: 'Lista de packs, no código da loja',
      status: 'passed',
      detail: 'Os 48 saem à venda, com o código rodado fora do emulador',
    },
    {
      subject: 'Aplicar e remover, sozinho e com outros mods',
      status: 'passed',
      detail: 'A remoção devolve a ISO idêntica',
    },
    {
      subject: 'Comprar packs na loja no PCSX2',
      status: 'untested',
      detail: 'Ainda não testado',
    },
    UNTESTED_CONSOLE,
  ],
  iso: ISO,
  steps: [DOWNLOAD_STEP, applyStep(FOLDER, 'Todos os Packs', EXAM_LAST), OPEN_STEP],
  problems: [
    ...PROBLEMS,
    {
      question: 'A loja continua com poucos packs',
      answer: 'Você abriu um savestate antigo. Inicie o jogo pelo disco.',
    },
  ],
  uninstall: REMOVE,
  files: [
    { path: 'remendos.json', description: 'O trecho trocado no jogo: original e novo' },
    { path: 'ferramentas/aplicar_mod.py', description: 'Aplica e remove o mod' },
  ],
  repositoryPath: repositoryPath(FOLDER),
};
