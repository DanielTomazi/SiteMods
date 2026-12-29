import { Component, computed, input, linkedSignal, signal } from '@angular/core';
import type { PictureCollection } from '@content/models';
import { normalize } from '@shared/text/normalize';
import { Icon } from '@shared/ui/icon/icon';
import { Lightbox } from '@shared/ui/lightbox/lightbox';
import { Media } from '@shared/ui/media/media';

/** Tudo o que o mod acrescenta, em imagens, com busca e filtro por grupo. */
@Component({
  selector: 'gm-picture-catalog',
  imports: [Icon, Lightbox, Media],
  templateUrl: './picture-catalog.html',
  styleUrl: './picture-catalog.scss',
  host: { '[class.has-wall]': 'collection().wall' },
})
export class PictureCatalog {
  readonly collection = input.required<PictureCollection>();
  /** Texto inicial do filtro. */
  readonly query = input('');

  protected readonly group = signal<string | null>(null);
  protected readonly text = linkedSignal(() => this.query());
  protected readonly opened = signal<number | null>(null);

  private readonly all = computed(() =>
    this.collection().groups.flatMap((group) =>
      group.items.map((item) => ({
        ...item,
        group: group.name,
        search: normalize(`${item.name} ${item.description ?? ''} ${group.name}`),
      })),
    ),
  );
  protected readonly items = computed(() => {
    const group = this.group();
    const text = normalize(this.text());
    return this.all().filter(
      (item) => (!group || item.group === group) && item.search.includes(text),
    );
  });
  protected readonly shots = computed(() =>
    this.items().map(({ media, name, description, group }) => ({
      media,
      alt: description ?? name,
      caption: description ? `${name}: ${description}` : `${name}, ${group}`,
    })),
  );

  protected type(event: Event): void {
    this.text.set((event.target as HTMLInputElement).value);
  }
}
