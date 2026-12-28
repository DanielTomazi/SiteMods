import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { REPOSITORY } from '@content/repository';
import { Icon } from '@shared/ui/icon/icon';

@Component({
  selector: 'gm-site-footer',
  imports: [Icon, RouterLink],
  host: { role: 'contentinfo' },
  template: `
    <div class="container">
      <p>
        Projeto de fã, sem ligação com as empresas dos jogos. O site hospeda só os mods: não há ISOs
        nem BIOS.
      </p>
      <nav aria-label="Rodapé">
        <a routerLink="/sobre">Sobre</a>
        <a [href]="repository.url" target="_blank" rel="noopener">
          Código no GitHub <gm-icon name="external" />
        </a>
      </nav>
    </div>
  `,
  styles: `
    :host {
      display: block;
      padding-block: 2rem;
      margin-top: clamp(4rem, 8vw, 7rem);
      font-size: 0.9375rem;
      color: var(--ink-soft);
      border-top: 1px solid var(--line);
    }

    .container {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem 3rem;
      align-items: center;
      justify-content: space-between;
    }

    p {
      max-width: 38rem;
    }

    nav {
      display: flex;
      gap: 1.75rem;
    }

    a {
      display: inline-flex;
      gap: 0.45rem;
      align-items: center;
      min-height: 2.75rem;
      text-decoration: none;
    }

    a:hover {
      color: var(--ink);
      text-decoration: underline;
    }
  `,
})
export class SiteFooter {
  protected readonly repository = REPOSITORY;
}
