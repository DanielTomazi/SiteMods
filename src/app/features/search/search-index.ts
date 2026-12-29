import { Service } from '@angular/core';
import { GAMES } from '@content/catalog';
import { CONSOLES } from '@content/consoles';
import { CHARACTERS } from '@content/games/bully/characters';
import { PIECE_STYLES } from '@content/games/getting-up/pieces';
import { AREAS } from '@content/games/yu-gi-oh-gx/areas';
import { normalize } from '@shared/text/normalize';

export interface SearchEntry {
  readonly id: string;
  readonly title: string;
  readonly context: string;
  readonly path: string;
  readonly queryParams?: Readonly<Record<string, string>>;
  readonly fragment?: string;
}

interface IndexedEntry extends SearchEntry {
  readonly weight: number;
  readonly name: string;
  readonly text: string;
}

const LIMIT = 9;

@Service()
export class SearchIndex {
  private readonly entries = this.build();

  search(query: string): readonly SearchEntry[] {
    const terms = normalize(query).split(' ').filter(Boolean);
    if (!terms.length) return this.entries.filter((entry) => entry.weight >= 3);

    return this.entries
      .filter((entry) => terms.every((term) => entry.text.includes(term)))
      .map((entry) => ({ entry, score: this.score(entry, terms) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, LIMIT)
      .map(({ entry }) => entry);
  }

  private score({ name, weight }: IndexedEntry, terms: readonly string[]): number {
    const matches = terms.filter((term) => name.split(' ').some((word) => word.startsWith(term)));
    return weight + matches.length * 2;
  }

  private build(): IndexedEntry[] {
    const add = (entry: SearchEntry, weight: number, extra = ''): IndexedEntry => ({
      ...entry,
      weight,
      name: normalize(entry.title),
      text: normalize(`${entry.title} ${entry.context} ${extra}`),
    });

    return [
      ...GAMES.flatMap((game) => [
        add(
          {
            id: game.slug,
            title: game.title,
            context: CONSOLES[game.console].name,
            path: `/jogos/${game.slug}`,
          },
          4,
        ),
        ...game.mods.map((mod) =>
          add(
            {
              id: `${game.slug}-${mod.slug}`,
              title: mod.name,
              context: `Mod de ${game.shortTitle}`,
              path: `/jogos/${game.slug}/${mod.slug}`,
            },
            3,
            mod.summary,
          ),
        ),
      ]),
      ...PIECE_STYLES.flatMap((style) =>
        style.pieces.map((piece) =>
          add(
            {
              id: piece.id,
              title: piece.name,
              context: `Grafite, ${style.name}`,
              path: '/jogos/getting-up/grafites-novos',
              queryParams: { aba: 'grafites', busca: piece.name },
              fragment: 'detalhes',
            },
            1,
            piece.description,
          ),
        ),
      ),
      ...AREAS.groups.flatMap((group) =>
        group.items.map((area) =>
          add(
            {
              id: area.id,
              title: area.name,
              context: `Área de Yu-Gi-Oh! GX, ${group.name}`,
              path: '/jogos/yu-gi-oh-gx/novas-areas',
              queryParams: { aba: 'areas', busca: area.name },
              fragment: 'detalhes',
            },
            1,
          ),
        ),
      ),
      ...CHARACTERS.map((character) =>
        add(
          {
            id: character.id,
            title: character.name,
            context: `Personagem de Bully, ${character.group}`,
            path: '/jogos/bully/menu-de-personagens',
            queryParams: { aba: 'personagens', busca: character.name },
            fragment: 'detalhes',
          },
          0,
        ),
      ),
    ];
  }
}
