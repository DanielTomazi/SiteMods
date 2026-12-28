import type { Console, ConsoleId } from './models';

export const CONSOLES: Record<ConsoleId, Console> = {
  ps2: {
    id: 'ps2',
    name: 'PlayStation 2',
    maker: 'Sony',
    summary:
      'O console de 2000 que segue firme nos emuladores. Os mods daqui foram feitos e testados no PCSX2, com a versão exata do jogo indicada em cada página.',
    specs: [
      { label: 'Lançamento', value: '4 de março de 2000, no Japão' },
      { label: 'Processador', value: 'Emotion Engine' },
      { label: 'Memória', value: '32 MB' },
      { label: 'Emulador usado', value: 'PCSX2' },
    ],
    emulator: { label: 'Site do PCSX2', url: 'https://pcsx2.net' },
  },
};
