import type { CommandTemplate } from '@content/models';

/** Monta a linha de comando do Windows, com cada caminho entre aspas. */
export function buildCommand(template: CommandTemplate, values: readonly string[]): string {
  const parts = template.fields.map(({ flag }, index) => {
    const path = `"${values[index].trim()}"`;
    return flag ? `${flag} ${path}` : path;
  });
  return ['python', template.script, ...parts].join(' ');
}

/** Caracteres que o Windows não aceita em caminhos. */
export const FORBIDDEN_IN_PATH = /["<>|?*]/;

/** Remove as aspas que o Windows põe em "Copiar como caminho". */
export function cleanPath(value: string): string {
  return value.trim().replace(/^"(.*)"$/, '$1');
}
