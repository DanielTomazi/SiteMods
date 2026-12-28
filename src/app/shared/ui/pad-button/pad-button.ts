import { Component, computed, input } from '@angular/core';
import type { PadButtonName, PadShape as Shape } from '@content/models';
import { PadShape } from '../pad-shape/pad-shape';

const LABELS: Record<PadButtonName, string> = {
  cross: 'botão xis',
  circle: 'botão círculo',
  square: 'botão quadrado',
  triangle: 'botão triângulo',
  up: 'direcional para cima',
  down: 'direcional para baixo',
  left: 'direcional para a esquerda',
  right: 'direcional para a direita',
  L1: 'L1',
};

const ROTATION: Partial<Record<PadButtonName, number>> = { up: 0, right: 90, down: 180, left: 270 };

@Component({
  selector: 'gm-pad-button',
  imports: [PadShape],
  host: { role: 'img', '[attr.aria-label]': 'label()', '[class]': 'name()' },
  template: `
    @if (shape(); as shape) {
      <gm-pad-shape [shape]="shape" />
    } @else if (rotation() !== undefined) {
      <svg viewBox="0 0 24 24" aria-hidden="true" [style.rotate.deg]="rotation()">
        <path d="M12 5.5 18.5 16h-13Z" />
      </svg>
    } @else {
      {{ name() }}
    }
  `,
  styles: `
    :host {
      display: inline-grid;
      place-items: center;
      width: 2rem;
      height: 2rem;
      font-size: 0.8125rem;
      font-weight: 700;
      color: #f4f2f7;
      background: var(--surface-3);
      border-radius: 50%;
      box-shadow: inset 0 -2px 0 rgb(255 255 255 / 0.14);
    }

    :host(.L1),
    :host(.up),
    :host(.down),
    :host(.left),
    :host(.right) {
      border-radius: 0.4rem;
    }

    :host(.cross) {
      color: #8fb4ff;
    }

    :host(.circle) {
      color: #ff7b85;
    }

    :host(.triangle) {
      color: #5fe0b0;
    }

    :host(.square) {
      color: #f59bd6;
    }

    gm-pad-shape {
      width: 1.05rem;
      height: 1.05rem;
    }

    svg {
      width: 1.15rem;
      fill: currentcolor;
    }
  `,
})
export class PadButton {
  readonly name = input.required<PadButtonName>();

  protected readonly label = computed(() => LABELS[this.name()]);
  protected readonly rotation = computed(() => ROTATION[this.name()]);
  protected readonly shape = computed<Shape | undefined>(() => {
    const name = this.name();
    return name === 'cross' || name === 'circle' || name === 'square' || name === 'triangle'
      ? name
      : undefined;
  });
}
