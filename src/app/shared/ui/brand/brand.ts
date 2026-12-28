import { Component } from '@angular/core';

@Component({
  selector: 'gm-brand',
  template: `
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="M4 3h29a3 3 0 0 1 3 3v28a3 3 0 0 1-3 3H4Z" fill="currentcolor" />
      <path d="M9 3v34" stroke="var(--ground)" stroke-width="1.5" />
      <path
        d="M16.5 14 28.5 26M28.5 14 16.5 26"
        stroke="var(--ground)"
        stroke-width="4.5"
        fill="none"
      />
    </svg>
    <span>GamingMods</span>
  `,
  styles: `
    :host {
      display: inline-flex;
      gap: 0.6rem;
      align-items: center;
      font-size: 1.0625rem;
      font-weight: 700;
      font-stretch: 108%;
      line-height: 1;
    }

    svg {
      width: 1.75rem;
    }
  `,
})
export class Brand {}
