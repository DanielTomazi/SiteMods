import type { Showcase } from '@content/models';

export type ModTab =
  'descricao' | 'instalacao' | 'personagens' | 'grafites' | 'areas' | 'testes' | 'arquivos';

interface TabOption {
  readonly id: ModTab;
  readonly label: string;
}

/** Aba extra dos mods que acrescentam uma lista de itens ao jogo. */
const EXTRA: Partial<Record<Showcase, TabOption>> = {
  characters: { id: 'personagens', label: 'Personagens' },
  graffiti: { id: 'grafites', label: 'Grafites' },
  areas: { id: 'areas', label: 'Áreas' },
};

export function tabsFor(showcase?: Showcase): readonly TabOption[] {
  const extra = showcase && EXTRA[showcase];
  return [
    { id: 'descricao', label: 'Descrição' },
    { id: 'instalacao', label: 'Instalação' },
    ...(extra ? [extra] : []),
    { id: 'testes', label: 'Testes' },
    { id: 'arquivos', label: 'Arquivos' },
  ];
}
