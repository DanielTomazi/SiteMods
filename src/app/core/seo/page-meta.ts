import { DOCUMENT, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import type { MediaKey, ThemeId } from '@content/models';
import { mediaUrl } from '@shared/ui/media/media-url';

export interface PageMeta {
  readonly title?: string;
  readonly description: string;
  readonly theme?: ThemeId;
  readonly image?: MediaKey;
}

const SITE_NAME = 'GamingMods';

/** Mantém título, metadados e cor de destaque da página em dia. Chame no construtor. */
export function definePage(meta: () => PageMeta): void {
  const title = inject(Title);
  const tags = inject(Meta);
  const root = inject(DOCUMENT).documentElement;

  effect(() => {
    const page = meta();
    const fullTitle = page.title ? `${page.title} | ${SITE_NAME}` : SITE_NAME;

    title.setTitle(fullTitle);
    tags.updateTag({ name: 'description', content: page.description });
    tags.updateTag({ property: 'og:title', content: fullTitle });
    tags.updateTag({ property: 'og:description', content: page.description });
    tags.updateTag({
      property: 'og:image',
      content: mediaUrl(page.image ?? 'bully/backdrop'),
    });
    root.setAttribute('data-theme', page.theme ?? 'neutral');
  });
}
