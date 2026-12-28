import { Component, computed, input, linkedSignal, resource } from '@angular/core';
import type { MediaKey } from '@content/models';
import { Media } from '../media/media';
import { nativeSrcset } from '../media/media-url';

const SIZES = '100vw';

/** Baixa a imagem antes de mostrá-la, para a troca não piscar. */
async function preload(key: MediaKey): Promise<MediaKey> {
  if (typeof Image === 'undefined') return key;
  const image = new Image();
  image.sizes = SIZES;
  image.srcset = nativeSrcset(key);
  await image.decode().catch(() => undefined);
  return key;
}

/** Arte larga no topo da página. Quando a imagem muda, uma se dissolve na outra. */
@Component({
  selector: 'gm-backdrop',
  imports: [Media],
  host: { 'aria-hidden': 'true' },
  template: `
    @for (image of [shown()]; track image) {
      <gm-media
        [key]="image"
        alt=""
        [sizes]="sizes"
        priority
        animate.enter="fade-in"
        animate.leave="fade-out"
      />
    }
  `,
  styleUrl: './backdrop.scss',
})
export class Backdrop {
  readonly image = input.required<MediaKey>();
  protected readonly sizes = SIZES;

  private readonly loader = resource({
    params: () => this.image(),
    loader: ({ params }) => preload(params),
  });
  private readonly loaded = computed(() =>
    this.loader.hasValue() ? this.loader.value() : undefined,
  );
  protected readonly shown = linkedSignal<MediaKey | undefined, MediaKey>({
    source: this.loaded,
    computation: (loaded, previous) => loaded ?? previous?.value ?? this.image(),
  });
}
