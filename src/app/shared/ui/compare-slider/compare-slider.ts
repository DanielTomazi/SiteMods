import { Component, computed, input, model } from '@angular/core';
import type { MediaKey } from '@content/models';
import { Media } from '../media/media';

/** Duas imagens sobrepostas com uma divisória. O controle real é um input range. */
@Component({
  selector: 'gm-compare-slider',
  imports: [Media],
  host: { '[style.--split.%]': 'position()', '[style.aspect-ratio]': 'ratio()' },
  template: `
    <gm-media [key]="before()" [alt]="alt() + ', textura original'" [sizes]="sizes()" />
    <gm-media class="after" [key]="after()" [alt]="alt() + ', textura do mod'" [sizes]="sizes()" />
    <span class="tag" aria-hidden="true">Original</span>
    <span class="tag is-after" aria-hidden="true">Com o mod</span>
    <div class="handle" aria-hidden="true">
      <svg viewBox="0 0 48 48"><path d="M19 15l-9 9 9 9M29 15l9 9-9 9" /></svg>
    </div>
    <input
      type="range"
      min="0"
      max="100"
      step="0.5"
      [attr.aria-label]="'Comparar antes e depois: ' + alt()"
      [attr.aria-valuetext]="valueText()"
      [value]="position()"
      (input)="slide($event)"
    />
  `,
  styleUrl: './compare-slider.scss',
})
export class CompareSlider {
  readonly before = input.required<MediaKey>();
  readonly after = input.required<MediaKey>();
  readonly alt = input.required<string>();
  readonly ratio = input(16 / 9);
  readonly sizes = input('100vw');
  readonly position = model(50);

  protected readonly valueText = computed(
    () => `${Math.round(100 - this.position())}% da imagem com o mod`,
  );

  protected slide(event: Event): void {
    this.position.set((event.target as HTMLInputElement).valueAsNumber);
  }
}
