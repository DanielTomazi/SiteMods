import { Component, computed, input, linkedSignal } from '@angular/core';
import { FormField, applyEach, form, required, validate } from '@angular/forms/signals';
import type { CommandTemplate } from '@content/models';
import { CopyButton } from '@shared/ui/copy-button/copy-button';
import { FORBIDDEN_IN_PATH, buildCommand, cleanPath } from './build-command';

interface PathEntry {
  path: string;
}

/** Formulário com os caminhos do usuário e o comando pronto para copiar. */
@Component({
  selector: 'gm-command-builder',
  imports: [CopyButton, FormField],
  templateUrl: './command-builder.html',
  styleUrl: './command-builder.scss',
})
export class CommandBuilder {
  readonly template = input.required<CommandTemplate>();

  private readonly entries = linkedSignal<PathEntry[]>(() =>
    this.template().fields.map(({ value }) => ({ path: value })),
  );
  protected readonly form = form(this.entries, (entries) => {
    applyEach(entries, (entry) => {
      required(entry.path, { message: 'Preencha este caminho.' });
      validate(entry.path, ({ value }) =>
        FORBIDDEN_IN_PATH.test(cleanPath(value()))
          ? { kind: 'forbidden', message: 'O Windows não aceita < > | ? * nem aspas no caminho.' }
          : undefined,
      );
    });
    validate(entries, ({ value }) => {
      const isos = value()
        .map(({ path }) => cleanPath(path).toLowerCase())
        .filter((path) => path.endsWith('.iso'));
      return new Set(isos).size < isos.length
        ? { kind: 'same-file', message: 'A nova ISO precisa ter outro nome.' }
        : undefined;
    });
  });

  protected readonly command = computed(() =>
    buildCommand(
      this.template(),
      this.entries().map(({ path }) => cleanPath(path)),
    ),
  );

  /** Avisa sobre a extensão sem bloquear: o arquivo pode ter outro nome. */
  protected hint(index: number): string {
    const extension = this.template().fields[index].extension;
    const path = cleanPath(this.entries()[index].path).toLowerCase();
    return extension && path && !path.endsWith(extension)
      ? `O caminho costuma terminar em ${extension}.`
      : '';
  }
}
