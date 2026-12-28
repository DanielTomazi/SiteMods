import { Service, signal } from '@angular/core';

/** Estado da janela de busca, que pode ser aberta de qualquer página. */
@Service()
export class SearchState {
  readonly opened = signal(false);
}
