import {
  Component,
  ElementRef,
  afterRenderEffect,
  booleanAttribute,
  computed,
  input,
  model,
  viewChild,
} from '@angular/core';
import { MEDIA } from '@content/media.generated';
import type { Shot } from '@content/models';
import { Icon } from '../icon/icon';
import { Media } from '../media/media';

const MAX_ZOOM = 1.75;

/** Imagem em tela cheia. Abre quando o índice recebe um número e fecha com null. */
@Component({
  selector: 'gm-lightbox',
  imports: [Icon, Media],
  templateUrl: './lightbox.html',
  styleUrl: './lightbox.scss',
})
export class Lightbox {
  readonly shots = input.required<readonly Shot[]>();
  /** Põe um fundo de parede atrás de desenhos com transparência. */
  readonly wall = input(false, { transform: booleanAttribute });
  readonly index = model.required<number | null>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  protected readonly current = computed(() => this.shots()[this.index() ?? -1]);
  /** Imagens pequenas crescem até um limite, para não ficarem borradas. */
  protected readonly maxHeight = computed(() => {
    const shot = this.current();
    return shot ? MEDIA[shot.media].height * MAX_ZOOM : null;
  });

  constructor() {
    afterRenderEffect(() => {
      const dialog = this.dialog().nativeElement;
      if (this.current() && !dialog.open) dialog.showModal();
      if (!this.current() && dialog.open) dialog.close();
    });
  }

  protected step(offset: number): void {
    const total = this.shots().length;
    this.index.update((index) => ((index ?? 0) + offset + total) % total);
  }

  protected closeOnBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.index.set(null);
  }
}
