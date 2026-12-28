import type { ImageLoaderConfig } from '@angular/common';
import { MEDIA } from '@content/media.generated';
import type { MediaKey } from '@content/models';

export function mediaUrl(key: MediaKey, width: number = MEDIA[key].width): string {
  return `media/${key}-${width}.webp`;
}

export function mediaSrcset(key: MediaKey): string {
  return MEDIA[key].widths.map((width) => `${width}w`).join(', ');
}

/** Atributo srcset completo, para carregar a imagem fora do NgOptimizedImage. */
export function nativeSrcset(key: MediaKey): string {
  return MEDIA[key].widths.map((width) => `${mediaUrl(key, width)} ${width}w`).join(', ');
}

/** Loader do NgOptimizedImage: escolhe o arquivo gerado para a largura pedida. */
export function mediaLoader({ src, width }: ImageLoaderConfig): string {
  return mediaUrl(src as MediaKey, width);
}
