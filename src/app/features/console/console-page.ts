import { Component, computed, input } from '@angular/core';
import { gamesFor } from '@content/catalog';
import type { Console } from '@content/models';
import { definePage } from '@core/seo/page-meta';
import { Breadcrumb } from '@shared/ui/breadcrumb/breadcrumb';
import { GameGrid } from '@shared/ui/game-grid/game-grid';
import { Icon } from '@shared/ui/icon/icon';

@Component({
  selector: 'gm-console-page',
  imports: [Breadcrumb, GameGrid, Icon],
  template: `
    <div class="container">
      <gm-breadcrumb [crumbs]="[{ label: 'Biblioteca', path: '/' }]" />
      <h1>{{ console().name }}</h1>
      <p>{{ console().summary }}</p>
      <a class="button" [href]="console().emulator.url" target="_blank" rel="noopener">
        {{ console().emulator.label }} <gm-icon name="external" />
      </a>
      <h2 class="visually-hidden">Jogos</h2>
      <gm-game-grid [games]="games()" />
    </div>
  `,
  styles: `
    .container {
      padding-top: calc(var(--header) + 2rem);
    }

    p {
      max-width: 40rem;
      margin-block: 0.75rem 1.5rem;
      color: var(--ink-soft);
    }

    gm-game-grid {
      display: block;
      margin-top: 3rem;
    }
  `,
})
export class ConsolePage {
  readonly console = input.required<Console>();
  protected readonly games = computed(() => gamesFor(this.console().id));

  constructor() {
    definePage(() => ({
      title: this.console().name,
      description: `Jogos de ${this.console().name} com mods hospedados aqui.`,
    }));
  }
}
