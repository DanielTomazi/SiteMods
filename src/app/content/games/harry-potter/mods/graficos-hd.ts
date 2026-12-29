import type { ModDetails } from '../../../models';
import { SCENES } from '../scenes';
import { PYTHON_PROBLEM } from '../../shared-steps';

export const DETAILS: ModDetails = {
  comparison: {
    scenes: SCENES,
    note: 'Os dois lados estão na mesma resolução, em 6x.',
  },
  description: [
    'As texturas do jogo foram refeitas com quatro vezes mais resolução em cada direção: personagens, Hogwarts, objetos, feitiços, quadribol, retratos e menus.',
    'Os personagens recebem ainda um repinte, com tecido de trama e dobras, cabelo com fios, tricô nos suéteres e pele com mais textura. A ISO não é modificada e o save continua valendo.',
  ],
  runsOn: 'PCSX2, no Windows',
  space: '15 GB livres',
  gallery: [],
  requirements: [
    'ISO da versão americana (NTSC-U, **SLUS-20826**), em `.iso`',
    'Windows e uma placa de vídeo com Vulkan',
    'Python 3',
    '[Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN/releases/tag/v0.2.5.0), arquivo `realesrgan-ncnn-vulkan-20220424-windows.zip`',
    '[texconv.exe](https://github.com/microsoft/DirectXTex/releases), da Microsoft',
    'Cerca de 15 GB livres durante a criação; o pacote pronto ocupa 2,4 GB',
  ],
  tests: [
    {
      subject: 'Menus, prólogo, loja do Olivaras, dormitório e escadaria',
      status: 'passed',
      detail: 'Sem defeitos visíveis no PCSX2 2.9.268',
    },
    {
      subject: 'Velocidade',
      status: 'passed',
      detail: '100% nas cenas do dormitório, em 6x, com uma RTX 4060',
    },
    {
      subject: 'Personagens repintados',
      status: 'partial',
      detail: 'Harry e Olivaras no jogo; os outros, só nas imagens',
    },
    {
      subject: 'Resto de Hogwarts, demais feitiços, quadribol e chefes',
      status: 'untested',
      detail: 'Texturas geradas, mas não conferidas no jogo',
    },
    { subject: 'Outras placas de vídeo', status: 'untested', detail: 'Ainda não testado' },
    { subject: 'PlayStation 2 real', status: 'unsupported', detail: 'Só funciona no emulador' },
  ],
  iso: {
    region: 'Americana',
    serial: 'SLUS-20826',
    sha256: '3eef56919a53d0d4ee9b6c2080fc63ed596665b46f1ebd4fd8b363cede603f24',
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
            'Abra a pasta `Mod-Graficos-HD/Arquivos/ferramentas`.',
            'Clique na barra de endereço, digite `cmd` e aperte Enter.',
            'Instale as bibliotecas e rode o gerador.',
          ],
        },
        {
          kind: 'code',
          label: 'Bibliotecas',
          code: 'python -m pip install -r requirements.txt',
        },
        {
          kind: 'command',
          command: {
            script: 'gerar_texturas.py',
            fields: [
              { label: 'Sua ISO', value: 'C:\\Jogos\\Harry Potter.iso', extension: '.iso' },
              { label: 'Pasta de saída', value: 'C:\\Jogos\\HP-HD' },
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
          kind: 'text',
          text: 'No fim aparece uma linha com `ok`. Guarde a pasta `_trabalho` se for repintar os personagens.',
        },
      ],
    },
    {
      title: 'Repinte os personagens',
      optional: true,
      blocks: [
        {
          kind: 'text',
          text: 'Sem este passo, os personagens ficam em HD, mas sem os tecidos e cabelos novos. Ele exige uma placa **NVIDIA** com 8 GB e cerca de 10 GB livres, porque baixa o modelo Stable Diffusion 1.5 na primeira vez. Tudo roda no seu computador, em cerca de 35 minutos com uma RTX 4060.',
        },
        {
          kind: 'code',
          label: 'Bibliotecas',
          code: 'python -m pip install torch --index-url https://download.pytorch.org/whl/cu126\npython -m pip install -r requirements-personagens.txt',
        },
        {
          kind: 'command',
          command: {
            script: 'repintar_personagens.py',
            fields: [
              { label: 'Sua ISO', value: 'C:\\Jogos\\Harry Potter.iso', extension: '.iso' },
              { label: 'Pasta de saída', value: 'C:\\Jogos\\HP-HD' },
              {
                label: 'Programa texconv',
                value: 'C:\\Jogos\\texconv.exe',
                flag: '--texconv',
                extension: '.exe',
              },
            ],
          },
        },
        { kind: 'text', text: 'Depois da linha com `ok`, a pasta `_trabalho` pode ser apagada.' },
      ],
    },
    {
      title: 'Copie para o PCSX2',
      blocks: [
        {
          kind: 'text',
          text: 'Copie a pasta `SLUS-20826` criada para dentro da pasta `textures` do PCSX2. O resultado deve ser:',
        },
        {
          kind: 'code',
          label: 'Caminho final',
          code: 'Documentos\\PCSX2\\textures\\SLUS-20826\\replacements\\*.dds',
        },
      ],
    },
    {
      title: 'Ative as texturas',
      blocks: [
        {
          kind: 'list',
          items: [
            'Feche o PCSX2.',
            'Abra `Documentos\\PCSX2\\gamesettings\\SLUS-20826_C71A6146.ini` no Bloco de Notas. Se não existir, crie.',
            'Acrescente o bloco abaixo e salve. Se já houver uma seção `[EmuCore/GS]`, junte as linhas a ela.',
          ],
        },
        {
          kind: 'code',
          label: 'SLUS-20826_C71A6146.ini',
          code: '[EmuCore/GS]\nLoadTextureReplacements = true\nPrecacheTextureReplacements = true\nupscale_multiplier = 6\nMaxAnisotropy = 16\nTriFilter = 2\ndithering_ps2 = 3\naccurate_blending_unit = 2',
        },
        {
          kind: 'note',
          text: 'Para comparar durante o jogo, escolha uma tecla livre, como F7, em **Toggle Texture Replacements** nos atalhos do PCSX2.',
        },
      ],
    },
  ],
  notes: {
    title: 'O que não muda',
    items: [
      '**Os modelos 3D.** As roupas ganham detalhe, mas os rostos mantêm o desenho original e o contorno continua com os mesmos polígonos do PS2.',
      '**Os mapas de luz.** Ampliados, eles criavam linhas nas paredes, então o mod usa os originais.',
      '**Os vídeos** do jogo.',
    ],
  },
  problems: [
    PYTHON_PROBLEM,
    {
      question: 'Nada mudou no jogo',
      answer: 'Confira o caminho das texturas e se o jogo é o SLUS-20826.',
    },
    { question: 'O jogo ficou lento', answer: 'Troque `upscale_multiplier` para 4 ou 3.' },
    {
      question: 'O computador fica sem memória ao abrir',
      answer: 'Troque `PrecacheTextureReplacements` para `false`.',
    },
    {
      question: 'Aparece "Esta ISO nao e a versao americana"',
      answer: 'O mod só foi feito para a SLUS-20826.',
    },
  ],
  uninstall:
    'Apague o bloco do arquivo `.ini`, ou troque `LoadTextureReplacements` para `false`. Para liberar espaço, apague a pasta `SLUS-20826` de `textures`.',
  files: [
    { path: 'ferramentas/gerar_texturas.py', description: 'Cria o pacote de texturas' },
    {
      path: 'ferramentas/repintar_personagens.py',
      description: 'Repinta roupas, cabelo e pele dos personagens',
    },
    { path: 'ferramentas/jogo.py', description: 'Lê a ISO e os pacotes .HOG do jogo' },
    {
      path: 'ferramentas/textura.py',
      description: 'Lê as texturas e calcula o nome que o PCSX2 procura',
    },
  ],
  repositoryPath: 'Jogos/Harry-Potter-and-the-Sorcerers-Stone-PS2/Mods/Mod-Graficos-HD',
};
