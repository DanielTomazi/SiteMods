import type { ModDetails } from '../../../models';
import {
  DOWNLOAD_WITH_LIBRARIES_STEP,
  EXAM_LAST,
  ISO,
  LIBRARIES_PROBLEM,
  OPEN_STEP,
  PROBLEMS,
  REMOVE,
  REQUIREMENTS,
  SPACE,
  UNTESTED_CONSOLE,
  applyStep,
  repositoryPath,
} from '../shared';

const FOLDER = 'Mod-Novas-Areas';

export const DETAILS: ModDetails = {
  showcase: 'areas',
  description: [
    'Cada lugar do mapa passa a abrir uma lista, com o lugar original em primeiro e as áreas novas depois. São 104: do ginásio e da biblioteca ao castelo da Camula, ao coliseu da Tania e ao Mundo dos Espíritos de Duelo.',
    'As áreas têm texturas próprias e seguem a câmera, a escala e a luz das salas do jogo. São recriações do que o anime mostra, não cópias quadro a quadro.',
    'Os personagens da série e os alunos comuns visitam as áreas em horários fixos, e você pode conversar e duelar com eles ali. A rotina original continua: as visitas entram entre um compromisso e outro.',
    'O visual ainda está em refinamento, principalmente árvores, grama e flores.',
  ],
  runsOn: 'PCSX2, em parte',
  space: SPACE,
  gallery: [
    {
      media: 'yu-gi-oh-gx/novas-areas/jogo-biblioteca',
      caption: 'Biblioteca',
      alt: 'Jogador entre as estantes e as mesas da biblioteca',
    },
    {
      media: 'yu-gi-oh-gx/novas-areas/destaques',
      caption: 'Nove das áreas novas. Imagem gerada a partir dos arquivos do mod',
      alt: 'Nove cenários em miniatura, entre eles a floresta, o heliporto e o restaurante',
    },
    {
      media: 'yu-gi-oh-gx/novas-areas/jogo-auditorio',
      caption: 'Auditório principal',
      alt: 'Jogador ao lado do palco do auditório, com o púlpito iluminado',
    },
    {
      media: 'yu-gi-oh-gx/novas-areas/jogo-quarto-do-zane',
      caption: 'Quarto do Zane Truesdale',
      alt: 'Jogador em um quarto azul, com cartas expostas em uma vitrine',
    },
    {
      media: 'yu-gi-oh-gx/novas-areas/jogo-restaurante-obelisco',
      caption: 'Restaurante do Obelisco',
      alt: 'Jogador entre mesas postas, sobre um tapete vermelho',
    },
    {
      media: 'yu-gi-oh-gx/novas-areas/jogo-saguao-obelisco-masculino',
      caption: 'Saguão do Obelisco masculino',
      alt: 'Jogador no saguão de mármore, com sofás azuis',
    },
    {
      media: 'yu-gi-oh-gx/novas-areas/jogo-quartos-obelisco-feminino',
      caption: 'Quartos do Obelisco feminino',
      alt: 'Jogador em um quarto rosa, com camas de dossel',
    },
    {
      media: 'yu-gi-oh-gx/novas-areas/jogo-heliporto',
      caption: 'Heliporto',
      alt: 'Jogador ao lado da pista do heliporto, com caixas e cones',
    },
  ],
  overview: {
    title: 'Visão geral das áreas',
    note: 'As 104 áreas, separadas por região. Clique para ampliar. As imagens foram geradas a partir dos arquivos do mod; não são capturas do jogo.',
    shots: [
      {
        media: 'yu-gi-oh-gx/novas-areas/academia-1',
        caption: 'Academia, parte 1',
        alt: 'Doze áreas da Academia, do saguão ao escritório do Crowler',
      },
      {
        media: 'yu-gi-oh-gx/novas-areas/academia-2',
        caption: 'Academia, parte 2',
        alt: 'Treze áreas da Academia, das quadras de tênis à Câmara dos Sete Portões',
      },
      {
        media: 'yu-gi-oh-gx/novas-areas/slifer-e-ra',
        caption: 'Slifer e Ra',
        alt: 'Doze áreas dos dormitórios Slifer Vermelho e Ra Amarelo',
      },
      {
        media: 'yu-gi-oh-gx/novas-areas/obelisco-masculino',
        caption: 'Obelisco masculino',
        alt: 'Seis áreas do dormitório Obelisco Azul masculino',
      },
      {
        media: 'yu-gi-oh-gx/novas-areas/obelisco-feminino',
        caption: 'Obelisco feminino',
        alt: 'Treze áreas do dormitório Obelisco Azul feminino, com o lago e o castelo da Camula',
      },
      {
        media: 'yu-gi-oh-gx/novas-areas/dormitorio-abandonado',
        caption: 'Dormitório abandonado',
        alt: 'Dez áreas do dormitório abandonado, da entrada ao laboratório secreto',
      },
      {
        media: 'yu-gi-oh-gx/novas-areas/floresta',
        caption: 'Floresta',
        alt: 'Dezesseis áreas da floresta, com a cachoeira, as ruínas e o coliseu',
      },
      {
        media: 'yu-gi-oh-gx/novas-areas/porto-penhasco-e-praia',
        caption: 'Porto, penhasco e praia',
        alt: 'Nove áreas do porto, do penhasco e da praia',
      },
      {
        media: 'yu-gi-oh-gx/novas-areas/vulcao-e-laboratorio',
        caption: 'Vulcão e laboratório',
        alt: 'Treze áreas do vulcão e do laboratório',
      },
    ],
  },
  requirements: [REQUIREMENTS.iso, REQUIREMENTS.python, REQUIREMENTS.libraries, REQUIREMENTS.space],
  tests: [
    {
      subject: 'Lista do mapa, montagem e saída das 104 áreas',
      status: 'passed',
      detail: 'No código do jogo, rodado fora do emulador',
    },
    {
      subject: 'Chegar da entrada à saída em cada área',
      status: 'passed',
      detail: 'Nas 104, pela grade de passos',
    },
    {
      subject: 'Rotina de cada personagem nos 73 horários do dia',
      status: 'passed',
      detail: 'No código do jogo, rodado fora do emulador',
    },
    {
      subject: 'Lugares originais no mapa',
      status: 'passed',
      detail: 'Continuam abrindo as mesmas salas',
    },
    {
      subject: 'Aplicar e remover, sozinho e com outros mods',
      status: 'passed',
      detail: 'A remoção devolve a ISO idêntica',
    },
    {
      subject: 'Visitar as áreas no PCSX2',
      status: 'partial',
      detail: 'Funcionou nas sete das capturas. As outras ainda não foram conferidas nesta versão',
    },
    {
      subject: 'Colisão e personagens nas áreas, no PCSX2',
      status: 'untested',
      detail: 'Ainda não testado',
    },
    {
      subject: 'Conversar, duelar, salvar e carregar dentro de uma área nova',
      status: 'untested',
      detail: 'Ainda não testado',
    },
    UNTESTED_CONSOLE,
  ],
  iso: ISO,
  steps: [
    DOWNLOAD_WITH_LIBRARIES_STEP,
    applyStep(
      FOLDER,
      'Novas Areas',
      'Este mod pode ser aplicado antes ou depois dos outros. ' + EXAM_LAST,
    ),
    {
      ...OPEN_STEP,
      blocks: [
        ...OPEN_STEP.blocks,
        {
          kind: 'note',
          text: 'O mod ainda não foi todo testado no emulador. **Use uma cópia do seu save.**',
        },
      ],
    },
    {
      title: 'Visite as áreas',
      blocks: [
        {
          kind: 'list',
          items: [
            'Saia de uma sala para abrir o mapa da Academia.',
            'Escolha um lugar e confirme. A lista dele abre.',
            'Desça na lista: ela mostra 8 itens por vez e rola para mostrar o resto. Os ícones mostram quem está em cada área.',
            'Escolha a área e confirme. Para voltar ao mapa, ande até a passagem clara na borda direita do cenário.',
          ],
        },
      ],
    },
  ],
  notes: {
    title: 'O que esperar',
    items: [
      'As áreas novas não têm eventos próprios, e os personagens usam nelas as mesmas falas do resto do jogo.',
      'São de 1 a 3 pessoas por vez em cada área, e há horas em que ela está vazia.',
      'Os Sete Estrelas e outros personagens secretos só aparecem depois de liberados no jogo.',
      'As salas originais continuam iguais, com um pouco menos de gente em alguns horários.',
      'Os nomes das áreas aparecem em português em qualquer idioma do jogo.',
    ],
  },
  problems: [
    ...PROBLEMS,
    LIBRARIES_PROBLEM,
    {
      question: 'Aparece "Esta ISO ja tem o mod"',
      answer:
        'Para trocar uma versão antiga do mod pela nova, remova antes ou parta da ISO original.',
    },
    {
      question: 'Aparece "Outro mod foi aplicado depois deste"',
      answer: 'Remova primeiro o último mod que você aplicou.',
    },
    {
      question: 'Não há ninguém na área',
      answer:
        'Volte em outro horário. Se os personagens ainda não aparecem em nenhuma área nova, passe o tempo ou vá para o dia seguinte: a rotina é relida quando o horário muda.',
    },
    {
      question: 'O mapa continua como antes',
      answer: 'Você abriu um savestate antigo. Inicie o jogo pelo disco.',
    },
    {
      question: 'Um item da lista está cinza',
      answer:
        'O jogo fecha aquele lugar em certos momentos da história. As áreas novas continuam abertas.',
    },
  ],
  uninstall: `**Antes, entre em uma sala original do jogo e salve lá.** Um save feito dentro de uma área nova aponta para um lugar que não existe sem o mod. ${REMOVE}`,
  files: [
    { path: 'remendos.json', description: 'Trechos trocados no jogo e a lista de áreas' },
    { path: 'ferramentas/aplicar_mod.py', description: 'Aplica e remove o mod' },
    { path: 'ferramentas/areas.py', description: 'As 104 áreas, uma função para cada' },
    {
      path: 'ferramentas/kit.py',
      description: 'Kit de montagem: paredes, móveis, água, luz e grade de passos',
    },
    {
      path: 'ferramentas/texturas.py',
      description: 'As texturas novas, desenhadas por código',
    },
    {
      path: 'ferramentas/trocas.py',
      description: 'Qual textura nova entra no lugar de cada textura do jogo',
    },
    {
      path: 'ferramentas/rotinas.py',
      description: 'Quem visita cada área e em que horário',
    },
    {
      path: 'ferramentas/formatos.py',
      description: 'Lê e grava os formatos de mapa do jogo',
    },
  ],
  repositoryPath: repositoryPath(FOLDER),
};
