import { Component, computed, input } from '@angular/core';
import { parseRichText } from './parse-rich-text';

/** Mostra negrito, código e links escritos em Markdown curto, sem usar innerHTML. */
@Component({
  selector: 'gm-rich-text',
  template: `
    @for (part of parts(); track $index) {
      @switch (part.kind) {
        @case ('strong') {
          <strong>{{ part.text }}</strong>
        }
        @case ('code') {
          <code>{{ part.text }}</code>
        }
        @case ('link') {
          <a [href]="part.url" target="_blank" rel="noopener">{{ part.text }}</a>
        }
        @default {
          <span>{{ part.text }}</span>
        }
      }
    }
  `,
  styles: `
    code {
      padding: 0.12em 0.35em;
      background: color-mix(in oklab, currentcolor 13%, transparent);
      border-radius: 0.25rem;
    }

    span {
      white-space: pre-wrap;
    }
  `,
})
export class RichText {
  readonly text = input.required<string>();
  protected readonly parts = computed(() => parseRichText(this.text()));
}
