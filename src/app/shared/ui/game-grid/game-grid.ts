import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { GameSummary } from '@content/models';
import { ModCountPipe } from '@shared/text/mod-count.pipe';
import { Cover } from '../cover/cover';

@Component({
  selector: 'gm-game-grid',
  imports: [Cover, ModCountPipe, RouterLink],
  template: `
    <ul>
      @for (game of games(); track game.slug) {
        <li>
          <a
            [routerLink]="['/jogos', game.slug]"
            [attr.data-theme]="game.slug"
            (pointerenter)="highlighted.emit(game)"
            (focus)="highlighted.emit(game)"
          >
            <gm-cover [game]="game" priority />
            <span class="title">{{ game.title }}</span>
            <span class="info">{{ game.year }} · {{ game.mods.length | modCount }}</span>
          </a>
        </li>
      }
    </ul>
  `,
  styleUrl: './game-grid.scss',
})
export class GameGrid {
  readonly games = input.required<readonly GameSummary[]>();
  /** Jogo sob o cursor ou com o foco do teclado. */
  readonly highlighted = output<GameSummary>();
}
