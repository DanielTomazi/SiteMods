import { Component, computed, input, linkedSignal, signal } from '@angular/core';
import { PIECE_STYLES } from '@content/games/getting-up/pieces';
import { normalize } from '@shared/text/normalize';
import { Icon } from '@shared/ui/icon/icon';
import { Lightbox } from '@shared/ui/lightbox/lightbox';
import { Media } from '@shared/ui/media/media';

const PIECES = PIECE_STYLES.flatMap((style) =>
  style.pieces.map((piece) => ({
    ...piece,
    style: style.name,
    text: normalize(`${piece.name} ${piece.description} ${style.name}`),
  })),
);

/** Todos os grafites do mod, com filtro por tipo. */
@Component({
  selector: 'gm-graffiti-catalog',
  imports: [Icon, Lightbox, Media],
  templateUrl: './graffiti-catalog.html',
  styleUrl: './graffiti-catalog.scss',
})
export class GraffitiCatalog {
  /** Texto inicial do filtro. */
  readonly query = input('');

  protected readonly styles = PIECE_STYLES.map(({ name }) => name);
  protected readonly style = signal<string | null>(null);
  protected readonly text = linkedSignal(() => this.query());
  protected readonly opened = signal<number | null>(null);

  protected readonly pieces = computed(() => {
    const style = this.style();
    const text = normalize(this.text());
    return PIECES.filter((piece) => (!style || piece.style === style) && piece.text.includes(text));
  });
  protected readonly shots = computed(() =>
    this.pieces().map(({ media, name, description }) => ({
      media,
      alt: description,
      caption: `${name}: ${description}`,
    })),
  );

  protected type(event: Event): void {
    this.text.set((event.target as HTMLInputElement).value);
  }
}
