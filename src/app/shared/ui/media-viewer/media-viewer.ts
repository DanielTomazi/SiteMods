import { Component, computed, input, linkedSignal, signal } from '@angular/core';
import type { Shot } from '@content/models';
import { Icon } from '../icon/icon';
import { Lightbox } from '../lightbox/lightbox';
import { Media } from '../media/media';

/** Imagem grande com miniaturas embaixo. */
@Component({
  selector: 'gm-media-viewer',
  imports: [Icon, Lightbox, Media],
  templateUrl: './media-viewer.html',
  styleUrl: './media-viewer.scss',
})
export class MediaViewer {
  readonly shots = input.required<readonly Shot[]>();

  protected readonly index = linkedSignal({ source: this.shots, computation: () => 0 });
  protected readonly current = computed(() => this.shots()[this.index()]);
  protected readonly enlarged = signal<number | null>(null);

  protected step(offset: number): void {
    const total = this.shots().length;
    this.index.update((index) => (index + offset + total) % total);
  }

  /** Ao fechar a tela cheia, a imagem grande continua na última que foi vista. */
  protected enlarge(index: number | null): void {
    if (index !== null) this.index.set(index);
    this.enlarged.set(index);
  }
}
