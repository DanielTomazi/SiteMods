import { Component, computed, input } from '@angular/core';
import type { PadShape as Shape, TestResult, TestStatus } from '@content/models';
import { PadShape } from '@shared/ui/pad-shape/pad-shape';

const STATUS: Record<TestStatus, { readonly label: string; readonly shape: Shape }> = {
  passed: { label: 'Testado', shape: 'circle' },
  partial: { label: 'Testado em parte', shape: 'triangle' },
  untested: { label: 'Não testado', shape: 'square' },
  unsupported: { label: 'Não funciona', shape: 'cross' },
};

@Component({
  selector: 'gm-test-results',
  imports: [PadShape],
  template: `
    <ul>
      @for (row of rows(); track row.subject) {
        <li>
          <gm-pad-shape [shape]="row.shape" [class.is-pending]="row.status === 'untested'" />
          <div>
            <h3>{{ row.subject }}</h3>
            <p>{{ row.detail }}</p>
          </div>
          <strong>{{ row.label }}</strong>
        </li>
      }
    </ul>
  `,
  styles: `
    ul {
      max-width: 56rem;
    }

    li {
      display: grid;
      grid-template-columns: 1.5rem 1fr auto;
      gap: 0.25rem 1.1rem;
      align-items: start;
      padding-block: 1.1rem;
      border-top: 1px solid var(--line);
    }

    h3 {
      font-size: 1rem;
    }

    p {
      color: var(--ink-soft);
    }

    gm-pad-shape {
      width: 1.25rem;
      height: 1.25rem;

      margin-top: 0.1rem;

      --shape-stroke: 13;
    }

    .is-pending {
      opacity: 0.55;
    }

    strong {
      text-align: right;
    }

    @media (max-width: 36rem) {
      strong {
        grid-row: 2;
        grid-column: 2;
        text-align: left;
      }
    }
  `,
})
export class TestResults {
  readonly results = input.required<readonly TestResult[]>();
  protected readonly rows = computed(() =>
    this.results().map((result) => ({ ...result, ...STATUS[result.status] })),
  );
}
