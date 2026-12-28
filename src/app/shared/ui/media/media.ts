import { NgOptimizedImage } from '@angular/common';
import { Component, booleanAttribute, computed, input } from '@angular/core';
import { MEDIA } from '@content/media.generated';
import type { MediaKey } from '@content/models';
import { mediaSrcset } from './media-url';

@Component({
  selector: 'gm-media',
  imports: [NgOptimizedImage],
  template: `
    <img
      [ngSrc]="key()"
      [ngSrcset]="srcset()"
      [sizes]="sizes()"
      [width]="size().width"
      [height]="size().height"
      [priority]="priority()"
      [alt]="alt()"
      draggable="false"
    />
  `,
  styles: `
    :host {
      display: block;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: var(--media-fit, cover);
      object-position: var(--media-position, center);
    }
  `,
})
export class Media {
  readonly key = input.required<MediaKey>();
  readonly alt = input.required<string>();
  readonly sizes = input('100vw');
  readonly priority = input(false, { transform: booleanAttribute });

  protected readonly size = computed(() => MEDIA[this.key()]);
  protected readonly srcset = computed(() => mediaSrcset(this.key()));
}
