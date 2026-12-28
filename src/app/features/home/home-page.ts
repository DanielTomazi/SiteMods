import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GAMES, gamesFor } from '@content/catalog';
import { CONSOLES } from '@content/consoles';
import { SearchState } from '@core/search/search-state';
import { definePage } from '@core/seo/page-meta';
import { Backdrop } from '@shared/ui/backdrop/backdrop';
import { GameGrid } from '@shared/ui/game-grid/game-grid';
import { Icon } from '@shared/ui/icon/icon';

/** Biblioteca: os jogos separados por console. */
@Component({
  selector: 'gm-home-page',
  imports: [Backdrop, GameGrid, Icon, RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {
  protected readonly search = inject(SearchState);
  protected readonly shelves = Object.values(CONSOLES)
    .map((console) => ({ console, games: gamesFor(console.id) }))
    .filter(({ games }) => games.length > 0);
  protected readonly highlighted = signal(GAMES[0]);

  constructor() {
    definePage(() => ({
      description: 'Mods para jogos clássicos, separados por console e por jogo.',
    }));
  }
}
