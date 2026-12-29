import type { ModDetails } from '../../../models';
import {
  DOWNLOAD_WITH_LIBRARIES_STEP,
  ISO,
  LIBRARIES_PROBLEM,
  PROBLEMS,
  REMOVE,
  REQUIREMENTS,
  SPACE,
  UNTESTED_CONSOLE,
  applyStep,
  repositoryPath,
} from '../shared';

const FOLDER = 'Mod-Exame-de-Admissao';

export const DETAILS: ModDetails = {
  description: [
    'A história começa com um exame: você arruma o deck e duela contra um de 20 alunos, sorteado na hora. O resultado define os dormitórios disponíveis, e o diretor Sheppard deixa você escolher entre eles.',
    'No Ra e no Obelisco, o seu personagem ganha o uniforme da cor do dormitório, novos retratos nos duelos e um quarto próprio, com cama para dormir e PC funcionando.',
    'Antes do exame, o diretor pergunta se você quer todas as cartas e todos os packs liberados desde o início.',
    'Alunos do Ra e do Obelisco também podem pular as aulas. Quem responde "Não" à pergunta recebe na hora as cartas que o professor daria naquele dia.',
    'As falas novas estão nos cinco idiomas do jogo: inglês, francês, alemão, italiano e espanhol.',
  ],
  runsOn: 'PCSX2, em parte',
  space: SPACE,
  gallery: [
    {
      media: 'yu-gi-oh-gx/exame-de-admissao/jogo-quarto-obelisco',
      caption: 'O jogador, com o uniforme azul, no quarto do Obelisco',
      alt: 'Jogador de uniforme azul em uma suíte com cama, sofás e tapetes',
    },
    {
      media: 'yu-gi-oh-gx/exame-de-admissao/quarto-obelisco',
      caption: 'Quarto do Obelisco. Imagem gerada a partir dos arquivos do mod',
      alt: 'Maquete do quarto do Obelisco, em azul, branco e dourado',
    },
    {
      media: 'yu-gi-oh-gx/exame-de-admissao/quarto-ra',
      caption: 'Quarto do Ra. Imagem gerada a partir dos arquivos do mod',
      alt: 'Maquete do quarto do Ra, em amarelo e madeira',
    },
  ],
  requirements: [REQUIREMENTS.iso, REQUIREMENTS.python, REQUIREMENTS.libraries, REQUIREMENTS.space],
  tests: [
    {
      subject: 'Exame e chegada ao dormitório Obelisco',
      status: 'passed',
      detail: 'No PCSX2',
    },
    { subject: 'Quarto e uniforme do Obelisco', status: 'passed', detail: 'No PCSX2' },
    {
      subject: 'Falas e escolhas do exame, em todos os resultados e idiomas',
      status: 'passed',
      detail: 'Em um simulador do roteiro',
    },
    {
      subject: 'Passagem livre até a cama, o PC e a porta dos quartos',
      status: 'passed',
      detail: 'Fora do emulador',
    },
    {
      subject: 'Aplicar e remover, sozinho e com os outros três mods',
      status: 'passed',
      detail: 'A remoção devolve a ISO idêntica',
    },
    {
      subject: 'Quartos e retratos dos três dormitórios',
      status: 'partial',
      detail: 'A leitura funcionou fora do emulador',
    },
    {
      subject: 'Pular as aulas, em todos os dias do calendário',
      status: 'partial',
      detail: 'Funcionou fora do emulador. No PCSX2, ainda não testado',
    },
    {
      subject: 'Chegada ao Ra e ao Slifer e retratos antes do duelo no PCSX2',
      status: 'untested',
      detail: 'Ainda não testado',
    },
    {
      subject: 'Salvar e carregar em cada dormitório',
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
      'Exame',
      'Se quiser usar também o **3 Cópias de Cada Carta** ou o **Todos os Packs na Loja**, instale-os **antes** deste. O Novas Áreas funciona em qualquer ordem.',
    ),
    {
      title: 'Comece uma história nova',
      blocks: [
        {
          kind: 'text',
          text: 'Abra a ISO no PCSX2 e inicie o Story Mode do começo, pela Parte 1. O deck montado antes, em **Deck Menu > Deck Edit** no menu principal, já chega pronto ao exame.',
        },
        {
          kind: 'note',
          text: '**Não use savestates** feitos sem o mod ou com uma versão anterior dele. O mod ainda não foi todo testado no emulador: **use uma cópia do seu save.**',
        },
      ],
    },
    {
      title: 'Faça o exame',
      blocks: [
        {
          kind: 'text',
          text: 'Você começa o duelo com 8000 pontos de vida. O que sobrar decide os dormitórios que pode escolher:',
        },
        {
          kind: 'list',
          items: [
            '**Vitória com 6000 ou mais:** Obelisco, Ra ou Slifer.',
            '**Vitória com 4000 a 5999:** Ra ou Slifer.',
            '**Vitória com menos de 4000, derrota ou empate:** Slifer.',
          ],
        },
      ],
    },
    {
      title: 'Ache o seu quarto',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Slifer:** a mesma porta do jogo, no quarto 204.',
            '**Ra:** a porta do prédio, no fim da passagem à esquerda.',
            '**Obelisco masculino:** a porta laranja do prédio.',
          ],
        },
      ],
    },
  ],
  notes: {
    title: 'O que esperar',
    items: [
      'O exame vale só para uma história nova. Saves antigos continuam no Slifer, como estavam.',
      'Algumas falas originais ainda podem tratar você como aluno do Slifer: o mod corrige só as do primeiro dia.',
      'A presença continua obrigatória em alguns dias: 1º, 17 e 23 de maio; 6, 14 e 23 de junho; 6 de julho; e 1º de agosto.',
      'Se você dormir até depois do horário da aula, a pergunta não aparece e as cartas daquele dia se perdem, como no jogo original.',
      'Os mods de cartas e de packs não são necessários com este. Eles valem nos saves antigos; nas histórias novas, vale a sua resposta ao diretor.',
    ],
  },
  problems: [
    ...PROBLEMS,
    LIBRARIES_PROBLEM,
    {
      question: 'Aparece "Outro mod foi aplicado depois deste"',
      answer: 'Remova os mods na ordem inversa da instalação.',
    },
    {
      question: 'O exame não aparece',
      answer: 'Você carregou um save antigo ou um savestate. Comece uma história nova.',
    },
  ],
  uninstall: `Antes, salve fora do seu quarto. Sem o mod, a história continua no Slifer. ${REMOVE}`,
  files: [
    { path: 'remendos.json', description: 'Trechos trocados no jogo: original e novo' },
    { path: 'ferramentas/aplicar_mod.py', description: 'Aplica e remove o mod' },
    {
      path: 'ferramentas/roteiro.py',
      description: 'O exame e as falas novas nos cinco idiomas',
    },
    { path: 'ferramentas/quartos.py', description: 'Os quartos do Ra e do Obelisco' },
    {
      path: 'ferramentas/uniforme.py',
      description: 'Os uniformes e os retratos do jogador',
    },
    {
      path: 'ferramentas/moveis.py, kit.py, texturas.py e trocas.py',
      description: 'Móveis, kit de montagem e texturas desenhadas por código',
    },
    {
      path: 'ferramentas/formatos.py',
      description: 'Lê e grava os formatos de mapa do jogo',
    },
  ],
  repositoryPath: repositoryPath(FOLDER),
};
