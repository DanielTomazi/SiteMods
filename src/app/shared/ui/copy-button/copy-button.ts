import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'gm-copy-button',
  imports: [Icon],
  template: `
    <button type="button" (click)="copy()">
      <gm-icon [name]="state() === 'copied' ? 'check' : 'copy'" />
      <span aria-live="polite">{{ label() }}</span>
    </button>
  `,
  styles: `
    button {
      display: inline-flex;
      gap: 0.5rem;
      align-items: center;
      min-height: 2.75rem;
      padding: 0 1rem;
      font-size: 0.9375rem;
      font-weight: 600;
      background: rgb(255 255 255 / 0.12);
      border-radius: 0.375rem;
      transition: background-color 0.2s;
    }

    button:hover {
      background: rgb(255 255 255 / 0.22);
    }
  `,
})
export class CopyButton {
  readonly text = input.required<string>();

  protected readonly state = signal<'idle' | 'copied' | 'failed'>('idle');
  protected readonly label = computed(
    () => ({ idle: 'Copiar', copied: 'Copiado', failed: 'Selecione e copie' })[this.state()],
  );
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.text());
      this.state.set('copied');
    } catch {
      this.state.set('failed');
    }
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.state.set('idle'), 2000);
  }
}
