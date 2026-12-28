import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SiteFooter } from '@core/layout/site-footer/site-footer';
import { SiteHeader } from '@core/layout/site-header/site-header';
import { SearchState } from '@core/search/search-state';
import { UpdateNotice } from '@core/updates/update-notice';
import { SearchDialog } from '@features/search/search-dialog';

@Component({
  selector: 'gm-root',
  imports: [RouterOutlet, SearchDialog, SiteFooter, SiteHeader, UpdateNotice],
  host: {
    '(document:keydown.control.k)': 'openSearch($event)',
    '(document:keydown.meta.k)': 'openSearch($event)',
  },
  template: `
    <a class="skip-link" href="#conteudo" (click)="skipToContent($event, main)">
      Pular para o conteúdo
    </a>
    <gm-site-header (searchOpened)="search.opened.set(true)" />
    <main id="conteudo" tabindex="-1" #main>
      <router-outlet />
    </main>
    <gm-site-footer />
    <gm-update-notice />

    @defer (when search.opened(); prefetch on idle) {
      <gm-search-dialog [(opened)]="search.opened" />
    }
  `,
})
export class App {
  protected readonly search = inject(SearchState);

  protected openSearch(event: Event): void {
    event.preventDefault();
    this.search.opened.set(true);
  }

  /** O link comum mudaria a rota por causa do base href. */
  protected skipToContent(event: Event, main: HTMLElement): void {
    event.preventDefault();
    main.focus();
  }
}
