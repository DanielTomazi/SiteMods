import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface Crumb {
  readonly label: string;
  readonly path: string;
}

/** Caminho até a página atual. O título da página não entra na lista. */
@Component({
  selector: 'gm-breadcrumb',
  imports: [RouterLink],
  template: `
    <nav aria-label="Você está em">
      <ol>
        @for (crumb of crumbs(); track crumb.path) {
          <li>
            <a [routerLink]="crumb.path">{{ crumb.label }}</a>
          </li>
        }
      </ol>
    </nav>
  `,
  styles: `
    ol {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
    }

    li:not(:last-child)::after {
      margin-left: 0.6rem;
      color: var(--ink-soft);
      content: '/';
    }

    a {
      display: inline-block;
      padding-block: 0.5rem;
      color: color-mix(in oklab, var(--ink) 85%, transparent);
      text-decoration: none;
    }

    a:hover {
      color: var(--ink);
      text-decoration: underline;
    }
  `,
})
export class Breadcrumb {
  readonly crumbs = input.required<readonly Crumb[]>();
}
