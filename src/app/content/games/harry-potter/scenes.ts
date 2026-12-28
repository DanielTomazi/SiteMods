import type { Scene } from '../../models';
import { scene } from '../scene';

export const SCENES: readonly Scene[] = [
  scene('harry-potter/graficos-hd/dormitorio', 'Dormitório'),
  scene('harry-potter/graficos-hd/personagem-frente', 'Harry, de frente'),
  scene('harry-potter/graficos-hd/personagem-costas', 'Harry, de costas'),
  scene('harry-potter/graficos-hd/detalhe-dormitorio', 'Malão, de perto'),
  scene('harry-potter/graficos-hd/escada', 'Escadaria'),
  scene('harry-potter/graficos-hd/detalhe-escada', 'Degraus, de perto'),
  scene('harry-potter/graficos-hd/olivaras', 'Loja do Olivaras'),
  scene('harry-potter/graficos-hd/detalhe-olivaras', 'Prateleira, de perto'),
];
