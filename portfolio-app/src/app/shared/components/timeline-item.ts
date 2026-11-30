import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ExperienceEntry } from '../../core/models/models';
import { TagChip } from './tag-chip';

@Component({
  selector: 'app-timeline-item',
  imports: [TagChip],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="item">
      <p class="when">{{ entry().start }} – {{ entry().end }}</p>
      <h3>{{ entry().role }}</h3>
      <p class="where">{{ entry().company }}</p>
      <p>{{ entry().summary }}</p>
      <ul>
        @for (h of entry().highlights; track h) {
          <li>{{ h }}</li>
        }
      </ul>
      <div class="tags">
        @for (t of entry().tech; track t) {
          <app-tag-chip>{{ t }}</app-tag-chip>
        }
      </div>
      @if (entry().relatedLink; as link) {
        <a class="more" [href]="'#' + link.target" (click)="navigate.emit(link.target); $event.preventDefault()">{{ link.label }}</a>
      }
    </article>
  `,
  styles: `
    .item { position: relative; padding: 0 0 var(--space-5) var(--space-4); border-left: 2px solid var(--border); }
    .item::before { content: ''; position: absolute; left: -7px; top: 0.35rem; width: 12px; height: 12px; border-radius: 50%; background: var(--gradient-accent); }
    .when { margin: 0; font-size: var(--fs-sm); color: var(--accent); font-weight: 600; }
    h3 { margin: var(--space-1) 0; }
    .where { margin: 0 0 var(--space-2); color: var(--text); }
    ul { color: var(--text-muted); padding-left: 1.1rem; }
    .tags { display: flex; flex-wrap: wrap; gap: var(--space-2); }
    .more { display: inline-flex; align-items: center; min-height: 44px; margin-top: var(--space-2); }
  `,
})
export class TimelineItem {
  readonly entry = input.required<ExperienceEntry>();
  readonly navigate = output<string>();
}
