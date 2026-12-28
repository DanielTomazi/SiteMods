import {
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  injectAsync,
  linkedSignal,
  model,
  resource,
  signal,
  viewChild,
} from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { Icon } from '@shared/ui/icon/icon';
import type { SearchEntry } from './search-index';

/** Busca global. O índice só é baixado quando a janela abre. */
@Component({
  selector: 'gm-search-dialog',
  imports: [FormField, Icon],
  templateUrl: './search-dialog.html',
  styleUrl: './search-dialog.scss',
})
export class SearchDialog {
  readonly opened = model(false);

  private readonly router = inject(Router);
  private readonly loadIndex = injectAsync(() =>
    import('./search-index').then((module) => module.SearchIndex),
  );
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  private readonly query = signal({ text: '' });
  protected readonly fields = form(this.query);
  private readonly index = resource({ loader: () => this.loadIndex() });
  protected readonly results = computed(() =>
    this.index.hasValue() ? this.index.value().search(this.query().text) : [],
  );
  protected readonly loading = this.index.isLoading;
  protected readonly active = linkedSignal({ source: this.results, computation: () => 0 });

  constructor() {
    afterRenderEffect(() => {
      const dialog = this.dialog().nativeElement;
      if (this.opened() && !dialog.open) dialog.showModal();
      if (!this.opened() && dialog.open) dialog.close();
    });
  }

  protected move(offset: number, event: Event): void {
    event.preventDefault();
    const total = this.results().length;
    if (!total) return;
    this.active.update((index) => (index + offset + total) % total);
    document.getElementById(`search-option-${this.active()}`)?.scrollIntoView({ block: 'nearest' });
  }

  protected confirm(event: Event): void {
    event.preventDefault();
    const entry = this.results()[this.active()];
    if (entry) this.go(entry);
  }

  protected go(entry: SearchEntry): void {
    this.closed();
    void this.router.navigate([entry.path], {
      queryParams: entry.queryParams,
      fragment: entry.fragment,
    });
  }

  protected closed(): void {
    this.opened.set(false);
    this.query.set({ text: '' });
  }

  protected closeOnBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.closed();
  }
}
