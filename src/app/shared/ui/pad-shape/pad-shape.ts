import { Component, input } from '@angular/core';
import type { PadShape as Shape } from '@content/models';

/** Os quatro símbolos do controle, em traço cheio. Usa a cor do texto. */
@Component({
  selector: 'gm-pad-shape',
  template: `
    <svg viewBox="0 0 100 100" aria-hidden="true">
      @switch (shape()) {
        @case ('cross') {
          <path d="M18 18 82 82M82 18 18 82" />
        }
        @case ('triangle') {
          <path d="M50 16 88 82H12Z" />
        }
        @case ('square') {
          <path d="M17 17h66v66H17Z" />
        }
        @case ('circle') {
          <circle cx="50" cy="50" r="36" />
        }
      }
    </svg>
  `,
  styles: `
    :host {
      display: block;
    }

    svg {
      width: 100%;
      height: 100%;
    }

    path,
    circle {
      fill: none;
      stroke: currentcolor;
      stroke-width: var(--shape-stroke, 14);
      stroke-linejoin: miter;
    }
  `,
})
export class PadShape {
  readonly shape = input.required<Shape>();
}
