import { Component, computed, input } from '@angular/core';

const PATHS = {
  arrow: 'M4 12h15M13 5.5 19.5 12 13 18.5',
  back: 'M20 12H5M11 5.5 4.5 12l6.5 6.5',
  search: 'M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13ZM15.5 15.5 20.5 20.5',
  close: 'M5 5l14 14M19 5 5 19',
  download: 'M12 4v11M6.5 10 12 15.5 17.5 10M4.5 20h15',
  external: 'M8 5h11v11M19 5 5.5 18.5',
  check: 'M4.5 12.5 10 18 19.5 6.5',
  copy: 'M9 9h11v11H9zM15 9V4H4v11h5',
  chevron: 'M6 9.5 12 15.5 18 9.5',
} as const;

export type IconName = keyof typeof PATHS;

@Component({
  selector: 'gm-icon',
  template: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path [attr.d]="path()" />
    </svg>
  `,
  styles: `
    :host {
      display: inline-block;
      flex: none;
      width: 1.25em;
      height: 1.25em;
    }

    svg {
      width: 100%;
      height: 100%;
    }

    path {
      fill: none;
      stroke: currentcolor;
      stroke-width: 2.25;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  protected readonly path = computed(() => PATHS[this.name()]);
}
