import type { ModDetails } from '../../../models';
import { DOWNLOAD_STEP, PYTHON_PROBLEM } from '../../shared-steps';

export const DETAILS: ModDetails = {
  description: [
    'O blackbook passa a ter 10 espaços de Pieces: a cartela ganhou mais duas páginas, com os espaços 5 a 10.',
    'O primeiro grafite, que várias missões bloqueiam, pode ser trocado como os outros. Vale também para os itens de Freeform que a missão travava.',
    'Funciona na ISO original e na que já tem o mod Grafites Novos.',
  ],
  runsOn: 'PCSX2',
  space: '4,4 GB livres',
  gallery: [
    {
      media: 'getting-up/dez-grafites-por-fase/pagina-1',
      caption: 'Espaços 1 a 4',
      alt: 'Blackbook aberto na primeira página da cartela, com quatro grafites',
    },
    {
      media: 'getting-up/dez-grafites-por-fase/pagina-2',
      caption: 'Espaços 5 a 8',
      alt: 'Blackbook aberto na segunda página da cartela, com mais quatro grafites',
    },
    {
      media: 'getting-up/dez-grafites-por-fase/pagina-3',
      caption: 'Espaços 9 e 10',
      alt: 'Blackbook aberto na terceira página da cartela, com dois grafites',
    },
    {
      media: 'getting-up/dez-grafites-por-fase/dez-grafites-no-jogo',
      caption: 'Dez grafites pintados, com o Grafites Novos junto',
      alt: 'Dez capturas do jogo, cada uma com um grafite diferente na parede',
    },
  ],
  requirements: [
    'ISO da versão americana (NTSC-U, **SLUS-21032**), original ou com o mod Grafites Novos',
    'Python 3, testado no Windows',
    'Cerca de 4,4 GB livres, se for criar uma cópia da ISO',
  ],
  tests: [
    {
      subject: 'Trocar o primeiro grafite na segunda missão',
      status: 'passed',
      detail: 'No PCSX2',
    },
    {
      subject: 'Encher os 10 espaços, sair do blackbook e voltar',
      status: 'passed',
      detail: 'No PCSX2',
    },
    { subject: 'Pintar com os 10 dentro de uma fase', status: 'passed', detail: 'No PCSX2' },
    {
      subject: 'Aplicar e remover na ISO original e na do Grafites Novos',
      status: 'passed',
      detail: 'A remoção devolve a ISO idêntica',
    },
    {
      subject: 'Salvar, desligar e carregar com os espaços 5 a 10 cheios',
      status: 'untested',
      detail: 'Ainda não testado',
    },
    {
      subject: 'Terminar uma missão sem o grafite que ela travava',
      status: 'untested',
      detail: 'Ainda não testado',
    },
    { subject: 'PlayStation 2 real', status: 'untested', detail: 'Ainda não testado' },
  ],
  iso: {
    region: 'Americana',
    serial: 'SLUS-21032',
    sha256: '10861b40d02d726cc36a582b1b04fb318fd912aaf5b726873931cbc297a2b15a',
    note: 'O verificador só reconhece a ISO original. A que tem o Grafites Novos também serve, mas aparece como diferente.',
  },
  steps: [
    DOWNLOAD_STEP,
    {
      title: 'Aplique o mod',
      blocks: [
        {
          kind: 'note',
          text: 'Se também quiser o Grafites Novos, **aplique ele primeiro**: o instalador dele só aceita a ISO original.',
        },
        {
          kind: 'list',
          items: [
            'Feche o emulador.',
            'Abra a pasta `Mod-10-Grafites-por-Fase/Arquivos/ferramentas`.',
            'Clique na barra de endereço da pasta, digite `cmd` e aperte Enter.',
            'Preencha os caminhos abaixo e rode o comando. A ISO de entrada fica intacta.',
          ],
        },
        {
          kind: 'command',
          command: {
            script: 'aplicar_mod.py',
            fields: [
              { label: 'Sua ISO', value: 'C:\\Jogos\\Getting Up.iso', extension: '.iso' },
              {
                label: 'Nova ISO, com o mod',
                value: 'C:\\Jogos\\Getting Up - 10 Grafites.iso',
                extension: '.iso',
              },
            ],
          },
        },
        { kind: 'text', text: 'A linha `ok mod aplicado` indica que deu certo.' },
        {
          kind: 'text',
          text: 'Se preferir alterar a própria ISO, sem criar outro arquivo, informe só um caminho:',
        },
        {
          kind: 'code',
          label: 'Na própria ISO',
          code: 'python aplicar_mod.py "C:\\Jogos\\Getting Up.iso"',
        },
      ],
    },
    {
      title: 'Abra no PCSX2',
      blocks: [
        {
          kind: 'note',
          text: 'O save do memory card continua valendo, mas **não use savestates** feitos sem o mod: eles trazem de volta o código antigo.',
        },
      ],
    },
    {
      title: 'Escolha os 10 grafites',
      blocks: [
        {
          kind: 'list',
          items: [
            'Em **Mission Select**, escolha a missão e confirme. O jogo volta os espaços 1 a 4 para o padrão nesse momento; os espaços 5 a 10 ficam como estavam.',
            'Aperte **○ (Black Book)** e entre em **Pieces**.',
            'Desça com o direcional. Depois do 4º espaço, a cartela vira a página: primeiro os espaços 5 a 8, depois 9 e 10. Subir a partir do 1º leva direto ao 10º.',
            'Aperte **✕** em um espaço, vazio ou não, e escolha o tipo e o grafite.',
            'Volte e comece a fase. Lá dentro, troque de grafite do mesmo jeito de sempre.',
          ],
        },
      ],
    },
  ],
  notes: {
    title: 'O que esperar',
    items: [
      'O Freeform (spray, marcador, estêncil e outros) continua com 4 espaços por tipo.',
      'Na terceira página, só os dois primeiros quadros são usados.',
      'O jogo avisa quando um grafite se repete na mesma página, mas não entre páginas diferentes.',
    ],
  },
  problems: [
    PYTHON_PROBLEM,
    {
      question: 'Aparece "Esta ISO nao e a versao esperada"',
      answer: 'A ISO é de outra versão, está comprimida ou tem outro mod no executável.',
    },
    { question: 'Aparece `PermissionError`', answer: 'Feche o emulador e tente de novo.' },
    {
      question: 'O jogo continua com 4 espaços',
      answer: 'Você abriu um savestate antigo. Inicie o jogo pelo disco.',
    },
    {
      question: 'A missão não avança',
      answer:
        'Coloque de volta no 1º espaço o grafite padrão da missão: algumas podem depender dele.',
    },
  ],
  uninstall:
    'Se criou uma cópia, volte a usar a ISO de antes. Se alterou a própria ISO, feche o emulador e rode `python aplicar_mod.py --remover "C:\\Jogos\\Getting Up.iso"` na pasta `ferramentas`. O save continua no mesmo formato; sem o mod, o jogo ignora os espaços 5 a 10.',
  files: [
    { path: 'codigo.s', description: 'Código do mod, em assembly do PS2, comentado' },
    {
      path: 'original.json',
      description: 'Instruções originais trocadas pelo mod, para conferir a ISO e para remover',
    },
    { path: 'ferramentas/aplicar_mod.py', description: 'Aplica e remove o mod' },
    { path: 'ferramentas/asm.py', description: 'Transforma o codigo.s em instruções' },
  ],
  repositoryPath: 'Jogos/Marc-Eckos-Getting-Up-PS2/Mods/Mod-10-Grafites-por-Fase',
};
