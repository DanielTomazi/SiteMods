import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { definePage } from '@core/seo/page-meta';

@Component({
  selector: 'gm-not-found-page',
  imports: [RouterLink],
  template: `
    <div class="container">
      <h1>Página não encontrada</h1>
      <p>O endereço está errado ou a página mudou de lugar.</p>
      <a class="button is-primary" routerLink="/">Ir para a biblioteca</a>
    </div>
  `,
  styles: `
    .container {
      display: grid;
      align-content: center;
      justify-items: start;
      min-height: 75svh;
      padding-top: var(--header);
    }

    p {
      margin-block: 0.75rem 1.75rem;
      color: var(--ink-soft);
    }
  `,
})
export class NotFoundPage {
  constructor() {
    definePage(() => ({
      title: 'Página não encontrada',
      description: 'O endereço está errado ou a página mudou de lugar.',
    }));
  }
}
