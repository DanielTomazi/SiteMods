import { MEDIA } from '../../media.generated';
import type { MediaKey } from '../../models';

export interface Comparison {
  readonly id: string;
  readonly name: string;
  readonly before: MediaKey;
  readonly after: MediaKey;
  readonly ratio: number;
}

type SceneId = MediaKey extends infer Key
  ? Key extends `harry-potter/graficos-hd/${infer Id}-depois`
    ? Id
    : never
  : never;

const scene = (id: SceneId, name: string): Comparison => {
  const after: MediaKey = `harry-potter/graficos-hd/${id}-depois`;
  const { width, height } = MEDIA[after];
  return { id, name, before: `harry-potter/graficos-hd/${id}-antes`, after, ratio: width / height };
};

export const COMPARISONS: readonly Comparison[] = [
  scene('personagem-frente', 'Harry, de frente'),
  scene('personagem-costas', 'Harry, de costas'),
  scene('dormitorio', 'Dormitório'),
  scene('detalhe-dormitorio', 'Malão, de perto'),
  scene('escada', 'Escadaria'),
  scene('detalhe-escada', 'Degraus, de perto'),
  scene('olivaras', 'Loja do Olivaras'),
  scene('detalhe-olivaras', 'Prateleira, de perto'),
];
