import type { MediaKey } from '../../models';
import { CHARACTER_GROUPS } from './characters.generated';

export interface Character {
  readonly id: string;
  readonly name: string;
  readonly group: string;
  readonly position: number;
  readonly groupSize: number;
  readonly media?: MediaKey;
}

const CAPTURES: Record<string, MediaKey> = {
  'Principais/Gary': 'bully/menu-de-personagens/menu-gary',
  'Greasers/Peanut': 'bully/menu-de-personagens/peanut',
  'Escola/Miss Peabody': 'bully/menu-de-personagens/menu-miss-peabody',
  'Animais/Pitbull': 'bully/menu-de-personagens/menu-pitbull',
  'Halloween/Pedro (Halloween)': 'bully/menu-de-personagens/mumia',
};

export const GROUPS: readonly string[] = CHARACTER_GROUPS.map((group) => group.name);

export const CHARACTERS: readonly Character[] = CHARACTER_GROUPS.flatMap((group) =>
  group.characters.map((name, index) => ({
    id: `${group.name}/${index}`,
    name,
    group: group.name,
    position: index + 1,
    groupSize: group.characters.length,
    media: CAPTURES[`${group.name}/${name}`],
  })),
);
