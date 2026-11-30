import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-tag-chip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="chip" [class.chip--accent]="accent()"><ng-content /></span>`,
  styles: `
    .chip { display: inline-block; padding: 0.2rem 0.65rem; border: 1px solid var(--border); border-radius: var(--radius-pill); background: var(--bg-elevated); color: var(--text-muted); font-size: var(--fs-sm); line-height: 1.5; }
    .chip--accent { color: var(--accent); border-color: var(--accent); }
  `,
})
export class TagChip {
  readonly accent = input(false);
}
