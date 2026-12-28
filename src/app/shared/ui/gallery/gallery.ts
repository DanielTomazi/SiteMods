import { Component, input, signal } from '@angular/core';
import type { Shot } from '@content/models';
import { Lightbox } from '../lightbox/lightbox';
import { Media } from '../media/media';

/** Grade de imagens. Cada uma abre em tela cheia. */
@Component({
  selector: 'gm-gallery',
  imports: [Lightbox, Media],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class Gallery {
  readonly shots = input.required<readonly Shot[]>();
  protected readonly opened = signal<number | null>(null);
}
