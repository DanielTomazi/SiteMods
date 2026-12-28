import { Component, computed, input, linkedSignal, signal } from '@angular/core';
import type { Comparison } from '@content/models';
import { CompareSlider } from '@shared/ui/compare-slider/compare-slider';
import { Media } from '@shared/ui/media/media';

/** Cenas do jogo com e sem o mod, comparadas com uma divisória. */
@Component({
  selector: 'gm-scene-comparison',
  imports: [CompareSlider, Media],
  template: `
    <div class="stage">
      @for (scene of [current()]; track scene.id) {
        <gm-compare-slider
          [style.--ratio]="scene.ratio"
          [before]="scene.before"
          [after]="scene.after"
          [alt]="scene.name"
          [ratio]="scene.ratio"
          [(position)]="position"
          sizes="(max-width: 1000px) 100vw, 900px"
        />
      }
    </div>
    <ul>
      @for (scene of comparison().scenes; track scene.id) {
        <li>
          <button
            type="button"
            (click)="index.set($index)"
            [attr.aria-label]="scene.name"
            [attr.aria-current]="$index === index()"
          >
            <gm-media [key]="scene.after" alt="" sizes="160px" />
          </button>
        </li>
      }
    </ul>
    <p>
      <strong>{{ current().name }}.</strong> {{ comparison().note }}
    </p>
  `,
  styleUrl: './scene-comparison.scss',
})
export class SceneComparison {
  readonly comparison = input.required<Comparison>();

  protected readonly index = linkedSignal({ source: this.comparison, computation: () => 0 });
  protected readonly current = computed(() => this.comparison().scenes[this.index()]);
  protected readonly position = signal(50);
}
