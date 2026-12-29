import type { PictureCollection } from '../../models';
import { AREA_GROUPS } from './areas.generated';

/** Áreas do mod Novas Áreas, separadas pelo lugar do mapa que abre cada uma. */
export const AREAS: PictureCollection = {
  searchLabel: 'Nome da área',
  groupLabel: 'Lugar no mapa',
  allLabel: 'Todas',
  emptyText: 'Nenhuma área encontrada.',
  note: 'Imagens geradas a partir dos arquivos do mod. As capturas do jogo estão no topo da página.',
  groups: AREA_GROUPS.map(({ name, areas }) => ({
    name,
    items: areas.map((area) => ({
      ...area,
      media: `yu-gi-oh-gx/novas-areas/areas/${area.id}` as const,
    })),
  })),
};
