import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { Icon } from '@shared/ui/icon/icon';
import type { HashMessage } from './hash-messages';

type State =
  | { readonly kind: 'idle' }
  | { readonly kind: 'reading'; readonly ratio: number }
  | { readonly kind: 'match' }
  | { readonly kind: 'mismatch'; readonly hash: string }
  | { readonly kind: 'error' };

/** Confere o SHA-256 da ISO em um Web Worker. O arquivo não sai do computador. */
@Component({
  selector: 'gm-iso-checker',
  imports: [Icon],
  templateUrl: './iso-checker.html',
  styleUrl: './iso-checker.scss',
})
export class IsoChecker {
  readonly serial = input.required<string>();
  readonly expected = input.required<string>();
  readonly note = input<string>();

  protected readonly state = signal<State>({ kind: 'idle' });
  protected readonly dragging = signal(false);
  private worker?: Worker;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.worker?.terminate());
  }

  protected pick(event: Event): void {
    const field = event.target as HTMLInputElement;
    const file = field.files?.[0];
    field.value = '';
    if (file) this.check(file);
  }

  protected drop(event: DragEvent): void {
    event.preventDefault();
    this.dragging.set(false);
    const file = event.dataTransfer?.files[0];
    if (file) this.check(file);
  }

  protected dragOver(event: DragEvent): void {
    event.preventDefault();
    this.dragging.set(true);
  }

  protected cancel(): void {
    this.worker?.terminate();
    this.state.set({ kind: 'idle' });
  }

  private check(file: File): void {
    this.worker?.terminate();
    this.state.set({ kind: 'reading', ratio: 0 });
    this.worker = new Worker(new URL('./iso-hash.worker', import.meta.url), { type: 'module' });
    this.worker.onmessage = ({ data }: MessageEvent<HashMessage>) => this.receive(data);
    this.worker.onerror = () => this.receive({ kind: 'error' });
    this.worker.postMessage(file);
  }

  private receive(message: HashMessage): void {
    if (message.kind === 'progress') {
      this.state.set({ kind: 'reading', ratio: message.ratio });
      return;
    }
    this.worker?.terminate();
    if (message.kind === 'error') this.state.set({ kind: 'error' });
    else if (message.hash === this.expected()) this.state.set({ kind: 'match' });
    else this.state.set({ kind: 'mismatch', hash: message.hash });
  }
}
