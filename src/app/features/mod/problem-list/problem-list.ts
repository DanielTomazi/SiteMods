import { AccordionGroup, AccordionPanel, AccordionTrigger } from '@angular/aria/accordion';
import { Component, input } from '@angular/core';
import type { Mod } from '@content/models';
import { Icon } from '@shared/ui/icon/icon';
import { RichText } from '@shared/ui/rich-text/rich-text';

@Component({
  selector: 'gm-problem-list',
  imports: [AccordionGroup, AccordionPanel, AccordionTrigger, Icon, RichText],
  template: `
    <div ngAccordionGroup>
      @for (problem of problems(); track problem.question) {
        <div class="item">
          <h3>
            <button type="button" ngAccordionTrigger [panel]="panel" #trigger="ngAccordionTrigger">
              <gm-rich-text [text]="problem.question" />
              <gm-icon name="chevron" />
            </button>
          </h3>
          <div
            ngAccordionPanel
            #panel="ngAccordionPanel"
            class="panel"
            [class.is-open]="trigger.expanded()"
          >
            <div>
              <p><gm-rich-text [text]="problem.answer" /></p>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
      margin-top: 1rem;
    }

    .item {
      border-top: 1px solid var(--line);
    }

    h3 {
      font: inherit;
      letter-spacing: 0;
    }

    button {
      display: flex;
      gap: 1rem;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      min-height: 3.5rem;
      padding: 0.75rem 0;
      font-size: 1rem;
      font-weight: 600;
      text-align: left;
    }

    gm-icon {
      transition: transform 0.35s var(--ease-out);
    }

    button[aria-expanded='true'] gm-icon {
      transform: rotate(180deg);
    }

    .panel {
      display: grid;
      grid-template-rows: 0fr;
      transition: grid-template-rows 0.35s var(--ease-out);

      > div {
        overflow: hidden;
      }

      p {
        padding-bottom: 1.25rem;
        color: var(--ink-soft);
      }
    }

    .is-open {
      grid-template-rows: 1fr;
    }
  `,
})
export class ProblemList {
  readonly problems = input.required<Mod['problems']>();
}
