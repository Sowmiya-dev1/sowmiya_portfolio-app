import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-filter-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bar" role="group" aria-label="Filter designs by category">
      @for (f of filters(); track f) {
        <button type="button" class="btn-app" [class.active]="f === active()" [attr.aria-pressed]="f === active()" (click)="select.emit(f)">{{ f }}</button>
      }
    </div>
  `,
  styles: `
    .bar { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-bottom: var(--space-4); }
    .active { background: var(--gradient-accent); border-color: transparent; color: #fff; }
    .active:hover { background: var(--gradient-accent); }
  `,
})
export class FilterBar {
  /** Already includes 'All Designs' and only categories that have items. */
  readonly filters = input.required<readonly string[]>();
  readonly active = input.required<string>();
  readonly select = output<string>();
}