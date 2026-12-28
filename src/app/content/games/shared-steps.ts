import type { InstallStep } from '../models';

/** Trechos iguais nas instruções de mais de um mod. */

export const DOWNLOAD_STEP: InstallStep = {
  title: 'Baixe os arquivos',
  blocks: [
    {
      kind: 'text',
      text: 'Clique em **Baixar mod**, no topo desta página, e extraia o ZIP em uma pasta qualquer.',
    },
    {
      kind: 'note',
      text: 'Na instalação do Python no Windows, marque **Add python.exe to PATH**.',
    },
  ],
};

export const REPLACE_ISO_STEP: InstallStep = {
  title: 'Troque a ISO original pela nova',
  optional: true,
  blocks: [
    { kind: 'text', text: 'Só se você quiser ficar com uma ISO, com o mesmo nome de antes:' },
    {
      kind: 'list',
      items: [
        'Abra a nova ISO e confira se o jogo inicia.',
        'Guarde a original em outro lugar, como backup.',
        'Dê à nova ISO o nome que a original tinha e coloque-a na mesma pasta.',
      ],
    },
    { kind: 'note', text: 'Sem o backup, não há como desfazer o mod.' },
  ],
};

export const PYTHON_PROBLEM = {
  question: '`python` não é reconhecido',
  answer: 'Reinstale o Python com **Add python.exe to PATH** marcado.',
} as const;
