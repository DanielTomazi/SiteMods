import { Component, DOCUMENT, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { SwUpdate } from '@angular/service-worker';

@Component({
  selector: 'gm-update-notice',
  template: `
    @if (ready()) {
      <div class="notice" role="status" animate.enter="notice-enter">
        <p>Tem uma versão nova do site.</p>
        <button type="button" (click)="reload()">Atualizar</button>
      </div>
    }
  `,
  styles: `
    .notice {
      position: fixed;
      right: 1rem;
      bottom: 1rem;
      z-index: 20;
      display: flex;
      gap: 1rem;
      align-items: center;
      padding: 0.75rem 0.75rem 0.75rem 1.25rem;
      background: var(--surface-3);
      border-radius: var(--radius);
    }

    button {
      min-height: 2.75rem;
      padding: 0 1rem;
      font-weight: 600;
      color: var(--on-accent);
      background: var(--accent);
      border-radius: var(--radius-small);
    }

    .notice-enter {
      animation: notice 0.5s var(--ease-out);
    }

    @keyframes notice {
      from {
        transform: translateY(150%);
      }
    }
  `,
})
export class UpdateNotice {
  private readonly updates = inject(SwUpdate);
  private readonly document = inject(DOCUMENT);
  private readonly event = toSignal(this.updates.versionUpdates);

  protected readonly ready = computed(() => this.event()?.type === 'VERSION_READY');

  protected async reload(): Promise<void> {
    await this.updates.activateUpdate();
    this.document.location.reload();
  }
}
