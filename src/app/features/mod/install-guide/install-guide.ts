import { Component, computed, input } from '@angular/core';
import type { InstallStep } from '@content/models';
import { storedSignal } from '@core/storage/stored-signal';
import { CopyButton } from '@shared/ui/copy-button/copy-button';
import { Icon } from '@shared/ui/icon/icon';
import { RichText } from '@shared/ui/rich-text/rich-text';
import { CommandBuilder } from '../command-builder/command-builder';

/** Passo a passo com progresso salvo no navegador. */
@Component({
  selector: 'gm-install-guide',
  imports: [CommandBuilder, CopyButton, Icon, RichText],
  templateUrl: './install-guide.html',
  styleUrl: './install-guide.scss',
})
export class InstallGuide {
  readonly steps = input.required<readonly InstallStep[]>();
  readonly storageKey = input.required<string>();

  protected readonly done = storedSignal<readonly string[]>(
    () => `instalacao/${this.storageKey()}`,
    [],
  );
  protected readonly remaining = computed(
    () => this.steps().filter((step) => !step.optional && !this.isDone(step)).length,
  );
  protected readonly status = computed(() => {
    if (!this.done().length) return '';
    const count = this.remaining();
    if (count === 0) return 'Tudo pronto. Bom jogo!';
    return count === 1 ? 'Falta 1 passo.' : `Faltam ${count} passos.`;
  });

  protected isDone(step: InstallStep): boolean {
    return this.done().includes(step.title);
  }

  protected toggle(step: InstallStep): void {
    this.done.update((done) =>
      done.includes(step.title)
        ? done.filter((title) => title !== step.title)
        : [...done, step.title],
    );
  }
}
