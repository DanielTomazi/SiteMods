import { WritableSignal, afterNextRender, effect, signal } from '@angular/core';

/**
 * Signal guardado no localStorage. Começa com o valor inicial, igual ao do HTML
 * pré-renderizado, e lê o que estava salvo depois da primeira renderização.
 */
export function storedSignal<T>(key: () => string, initial: T): WritableSignal<T> {
  const value = signal(initial);
  const ready = signal(false);

  afterNextRender(() => {
    try {
      const saved = localStorage.getItem(key());
      if (saved !== null) value.set(JSON.parse(saved) as T);
    } catch {
      // Armazenamento bloqueado ou valor inválido: segue com o inicial.
    }
    ready.set(true);
  });

  effect(() => {
    const current = value();
    if (!ready()) return;
    try {
      localStorage.setItem(key(), JSON.stringify(current));
    } catch {
      // Sem armazenamento, o valor vale só para esta visita.
    }
  });

  return value;
}
