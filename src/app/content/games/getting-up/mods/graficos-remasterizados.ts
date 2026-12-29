import type { ModDetails } from '../../../models';
import { PYTHON_PROBLEM } from '../../shared-steps';
import { SCENES } from '../scenes';

export const DETAILS: ModDetails = {
  comparison: {
    scenes: SCENES,
    note: 'O lado original está na resolução do PS2, também em 16:9.',
  },
  description: [
    'São 5.543 texturas em resolução maior. Em cerca de 1.700 delas (paredes, ruas, prédios, veículos, objetos, armas, roupas e rostos), uma IA repinta o material: tijolo com relevo, concreto rachado, ferrugem, tecido e pele. As outras, como menus, luzes e grafites, são só ampliadas, para manter o desenho.',
    'A luz também é nova: sombra de contato, luz rebatida, relevo nas superfícies, reflexo no chão, névoa ao longe e brilho nas lâmpadas.',
    'O jogo passa a rodar em 16:9 e em resolução 4 vezes maior. A ISO não é modificada, o save continua valendo e o mod funciona junto com o Grafites Novos.',
  ],
  runsOn: 'PCSX2, no Windows',
  space: '30 GB livres',
  gallery: [
    {
      media: 'getting-up/graficos-remasterizados/tela-cheia',
      caption: 'Passarela em tela cheia, com o mod',
      alt: 'Trane andando em uma passarela à noite, com reflexos no chão',
    },
  ],
  requirements: [
    'ISO da versão americana (NTSC-U, **SLUS-21032**), em `.iso`, original ou com o Grafites Novos',
    'Windows e uma placa **NVIDIA** com 8 GB',
    '[Python 3.12](https://www.python.org/downloads/)',
    '[Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN/releases/tag/v0.2.5.0), arquivo `realesrgan-ncnn-vulkan-20220424-windows.zip`',
    '[texconv.exe](https://github.com/microsoft/DirectXTex/releases), da Microsoft',
    '[ReShade](https://reshade.me), versão comum',
    'Cerca de 30 GB livres durante a criação; o pacote pronto ocupa 5,1 GB',
  ],
  tests: [
    {
      subject: 'Menus, seleção de missão, pausa e trechos parados de três fases',
      status: 'passed',
      detail: 'No PCSX2 2.9.268',
    },
    {
      subject: 'Velocidade',
      status: 'passed',
      detail: '100% em duas cenas, em 2560x1440, com uma RTX 4060',
    },
    {
      subject: 'Texturas das demais fases',
      status: 'partial',
      detail: 'Conferidas por amostragem nas imagens, não no jogo',
    },
    {
      subject: 'Combate, chefes, pintura de grafites e fases completas',
      status: 'untested',
      detail: 'Ainda não testado',
    },
    { subject: 'Outras placas de vídeo', status: 'untested', detail: 'Ainda não testado' },
    { subject: 'PlayStation 2 real', status: 'unsupported', detail: 'Só funciona no emulador' },
  ],
  iso: {
    region: 'Americana',
    serial: 'SLUS-21032',
    sha256: '10861b40d02d726cc36a582b1b04fb318fd912aaf5b726873931cbc297a2b15a',
    note: 'O verificador só reconhece a ISO original. A que tem o Grafites Novos também serve, mas aparece como diferente.',
  },
  steps: [
    {
      title: 'Baixe o que é preciso',
      blocks: [
        {
          kind: 'text',
          text: 'As texturas vêm da arte do jogo, por isso não vêm no ZIP. Um programa as cria a partir da **sua** ISO.',
        },
        {
          kind: 'text',
          text: 'Clique em **Baixar mod**, no topo desta página, e baixe também os itens da lista de requisitos. Extraia tudo.',
        },
        {
          kind: 'note',
          text: 'Na instalação do Python no Windows, marque **Add python.exe to PATH**.',
        },
      ],
    },
    {
      title: 'Crie as texturas',
      blocks: [
        {
          kind: 'list',
          items: [
            'Abra a pasta `Mod-Graficos-Remasterizados/Arquivos/ferramentas`.',
            'Clique na barra de endereço, digite `cmd` e aperte Enter.',
            'Instale as bibliotecas e rode o gerador.',
          ],
        },
        {
          kind: 'code',
          label: 'Bibliotecas',
          code: 'python -m pip install torch --index-url https://download.pytorch.org/whl/cu126\npython -m pip install -r requirements.txt',
        },
        {
          kind: 'command',
          command: {
            script: 'gerar_texturas.py',
            fields: [
              { label: 'Sua ISO', value: 'C:\\Jogos\\Getting Up.iso', extension: '.iso' },
              { label: 'Pasta de saída', value: 'C:\\Jogos\\GU-HD' },
              {
                label: 'Programa do Real-ESRGAN',
                value: 'C:\\Jogos\\realesrgan\\realesrgan-ncnn-vulkan.exe',
                flag: '--esrgan',
                extension: '.exe',
              },
              {
                label: 'Programa texconv',
                value: 'C:\\Jogos\\texconv.exe',
                flag: '--texconv',
                extension: '.exe',
              },
            ],
          },
        },
        {
          kind: 'note',
          text: '**Demora várias horas**, mesmo com uma RTX 4060. Você pode fechar e rodar de novo: ele continua de onde parou.',
        },
        {
          kind: 'text',
          text: 'Na primeira vez, baixa cerca de 5 GB de modelos de IA (Stable Diffusion 1.5). Tudo roda no seu computador. No fim aparece uma linha com `ok`, e a pasta `_trabalho` pode ser apagada.',
        },
      ],
    },
    {
      title: 'Copie as texturas',
      blocks: [
        {
          kind: 'text',
          text: 'Copie a pasta `SLUS-21032` criada para dentro da pasta `textures` do PCSX2. O resultado deve ser:',
        },
        {
          kind: 'code',
          label: 'Caminho final',
          code: 'Documentos\\PCSX2\\textures\\SLUS-21032\\replacements\\*.dds',
        },
      ],
    },
    {
      title: 'Copie a configuração',
      blocks: [
        {
          kind: 'text',
          text: 'Com o PCSX2 fechado, copie `Arquivos/SLUS-21032_1CF99B88.ini` para `Documentos\\PCSX2\\gamesettings`. Se já houver um arquivo com esse nome, junte as linhas em vez de substituir. Ela vale só para este jogo.',
        },
      ],
    },
    {
      title: 'Instale a luz',
      blocks: [
        {
          kind: 'note',
          text: 'O ReShade age em todos os jogos abertos pelo mesmo emulador. Por isso, faça uma **cópia da pasta do programa PCSX2** e use a cópia só para o Getting Up. Os saves são os mesmos, desde que o seu PCSX2 guarde os dados em `Documentos\\PCSX2`.',
        },
        {
          kind: 'list',
          items: [
            'Abra o instalador do ReShade e escolha o `pcsx2-qt.exe` da cópia.',
            'Escolha **DirectX 10/11/12**.',
            'Na lista de efeitos, marque **SweetFX**, que traz o SMAA, e conclua.',
            'Copie `Arquivos/luz/GettingUp_Luz.fx` para `reshade-shaders\\Shaders`, dentro da cópia.',
            'Copie `ReShade.ini` e `GettingUp.ini`, também de `Arquivos/luz`, para a pasta do `pcsx2-qt.exe`, substituindo o que houver.',
          ],
        },
        {
          kind: 'text',
          text: 'Abra o jogo por essa cópia e jogue em **tela cheia**, num monitor 16:9. Em janela, a sombra e o reflexo podem sair do lugar.',
        },
        {
          kind: 'text',
          text: 'Durante o jogo, a tecla **End** liga e desliga a luz nova, e **Home** abre o painel do ReShade, para ajustar sombra, reflexo, brilho e cor.',
        },
      ],
    },
  ],
  notes: {
    title: 'O que não muda',
    items: [
      '**Os modelos 3D.** Personagens e cenários continuam com os mesmos polígonos do PS2.',
      '**As animações e os vídeos** do jogo.',
      '**Letras muito pequenas.** O que já era ilegível no original continua ilegível.',
    ],
  },
  problems: [
    PYTHON_PROBLEM,
    {
      question: 'As texturas não mudaram',
      answer: 'Confira o caminho e se o jogo é o SLUS-21032.',
    },
    {
      question: 'A luz não mudou',
      answer: 'Confira se abriu a cópia do PCSX2 e se o renderizador é o Direct3D 11.',
    },
    { question: 'As sombras estão fora do lugar', answer: 'Use tela cheia, em 16:9.' },
    {
      question: 'O jogo ficou lento',
      answer: 'Troque `upscale_multiplier` para 3, ou desligue a luz com End.',
    },
    {
      question: 'As texturas antigas aparecem por um instante',
      answer:
        'É o carregamento. Para evitar, use `LoadTextureReplacementsAsync = false`, com pequenas travadas em troca.',
    },
    {
      question: 'A imagem está escura ou clara demais',
      answer: 'Aperte Home e ajuste **Exposição**.',
    },
  ],
  uninstall:
    'Apague a cópia do PCSX2, o arquivo `SLUS-21032_1CF99B88.ini` de `gamesettings` e a pasta `SLUS-21032` de `textures`.',
  files: [
    {
      path: 'SLUS-21032_1CF99B88.ini',
      description: 'Configuração do PCSX2 para este jogo',
    },
    { path: 'luz/GettingUp_Luz.fx', description: 'O efeito de luz e atmosfera' },
    {
      path: 'luz/GettingUp.ini e luz/ReShade.ini',
      description: 'Ajustes prontos do ReShade',
    },
    { path: 'ferramentas/gerar_texturas.py', description: 'Cria o pacote de texturas' },
    {
      path: 'ferramentas/materiais.py',
      description: 'Diz qual material a IA pinta em cada textura',
    },
    {
      path: 'ferramentas/jogo.py',
      description: 'Lê a ISO e calcula o nome que o PCSX2 procura',
    },
  ],
  repositoryPath: 'Jogos/Marc-Eckos-Getting-Up-PS2/Mods/Mod-Graficos-Remasterizados',
};
