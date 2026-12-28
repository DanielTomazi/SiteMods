import { Component, computed, input, linkedSignal } from '@angular/core';
import { CHARACTERS, GROUPS } from '@content/games/bully/characters';
import { normalize } from '@shared/text/normalize';
import { Icon } from '@shared/ui/icon/icon';

/** Todos os personagens do menu, na ordem em que aparecem no jogo. */
@Component({
  selector: 'gm-character-list',
  imports: [Icon],
  template: `
    <div class="toolbar">
      <label class="text-field">
        <gm-icon name="search" />
        <input
          id="character-search"
          type="search"
          placeholder="Nome ou categoria"
          aria-label="Filtrar personagens"
          autocomplete="off"
          [value]="text()"
          (input)="type($event)"
        />
      </label>
      <p role="status">{{ total() }} {{ total() === 1 ? 'personagem' : 'personagens' }}</p>
    </div>

    @for (group of groups(); track group.name) {
      <section>
        <h2>
          {{ group.name }} <small>{{ group.characters.length }}</small>
        </h2>
        <ul>
          @for (character of group.characters; track character.id) {
            <li>{{ character.name }}</li>
          }
        </ul>
      </section>
    } @empty {
      <p>Nenhum personagem com esse nome.</p>
    }
  `,
  styleUrl: './character-list.scss',
})
export class CharacterList {
  /** Texto inicial do filtro. */
  readonly query = input('');

  protected readonly text = linkedSignal(() => this.query());
  private readonly matches = computed(() => {
    const text = normalize(this.text());
    return CHARACTERS.filter(({ name, group }) => normalize(`${name} ${group}`).includes(text));
  });
  protected readonly total = computed(() => this.matches().length);
  protected readonly groups = computed(() =>
    GROUPS.map((name) => ({
      name,
      characters: this.matches().filter((character) => character.group === name),
    })).filter(({ characters }) => characters.length > 0),
  );

  protected type(event: Event): void {
    this.text.set((event.target as HTMLInputElement).value);
  }
}
