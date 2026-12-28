import { Component, booleanAttribute, input } from '@angular/core';
import type { GameSummary } from '@content/models';
import { Media } from '../media/media';

/** Capa do jogo. O nome de transição faz a capa viajar de uma página para a outra. */
@Component({
  selector: 'gm-cover',
  imports: [Media],
  host: { '[style.view-transition-name]': '"cover-" + game().slug' },
  template: `
    <gm-media [key]="game().cover" [alt]="alt()" [sizes]="sizes()" [priority]="priority()" />
  `,
  styles: `
    :host {
      position: relative;
      display: block;
      aspect-ratio: 512 / 736;
      overflow: hidden;
      background: var(--surface);
      border-radius: var(--radius-small);
      box-shadow: 0 1.25rem 2.5rem rgb(0 0 0 / 0.5);
      view-transition-class: game-cover;
    }

    :host::after {
      position: absolute;
      inset: 0;
      content: '';
      border-radius: inherit;
      box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.12);
    }

    gm-media {
      height: 100%;
    }
  `,
})
export class Cover {
  readonly game = input.required<GameSummary>();
  readonly alt = input('');
  readonly sizes = input('(max-width: 640px) 45vw, 310px');
  readonly priority = input(false, { transform: booleanAttribute });
}
