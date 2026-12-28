import { Component, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CONSOLES } from '@content/consoles';
import { Brand } from '@shared/ui/brand/brand';
import { Icon } from '@shared/ui/icon/icon';

@Component({
  selector: 'gm-site-header',
  imports: [Brand, Icon, RouterLink, RouterLinkActive],
  host: { role: 'banner' },
  template: `
    <div class="container">
      <a routerLink="/" class="home" aria-label="GamingMods, página inicial"><gm-brand /></a>
      <nav aria-label="Principal">
        <a
          routerLink="/"
          routerLinkActive="is-active"
          [routerLinkActiveOptions]="{ exact: true }"
          class="wide"
          >Biblioteca</a
        >
        @for (console of consoles; track console.id) {
          <a [routerLink]="['/consoles', console.id]" routerLinkActive="is-active" class="wide">{{
            console.name
          }}</a>
        }
        <a routerLink="/sobre" routerLinkActive="is-active">Sobre</a>
      </nav>
      <button
        type="button"
        (click)="searchOpened.emit()"
        aria-label="Buscar"
        aria-keyshortcuts="Control+K"
      >
        <gm-icon name="search" />
        <span>Buscar</span>
        <kbd>Ctrl K</kbd>
      </button>
    </div>
  `,
  styleUrl: './site-header.scss',
})
export class SiteHeader {
  readonly searchOpened = output();
  protected readonly consoles = Object.values(CONSOLES);
}
