import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Project } from '../../core/models/models';
import { TagChip } from './tag-chip';

@Component({
  selector: 'app-project-card',
  imports: [TagChip],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="card">
      <div class="top">
        @if (project().period) {
          <p class="period">{{ project().period }}</p>
        }
        @if (project().status === 'details-coming-soon') {
          <app-tag-chip [accent]="true">Case study details coming soon</app-tag-chip>
        } @else if (project().status === 'in-progress') {
          <app-tag-chip [accent]="true">Work in progress</app-tag-chip>
        }
      </div>
      <h3>{{ project().title }}</h3>
      <p class="summary">{{ project().summary }}</p>
      <div class="tags">
        @for (t of project().tech.slice(0, 6); track t) {
          <app-tag-chip>{{ t }}</app-tag-chip>
        }
      </div>
      <button type="button" class="btn-app" (click)="open.emit(project())">View details<span class="visually-hidden"> for {{ project().title }}</span></button>
    </article>
  `,
  styles: `
    :host { display: block; height: 100%; }
    .card { display: flex; flex-direction: column; gap: var(--space-2); height: 100%; padding: var(--space-4); background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); transition: transform var(--dur-med) var(--ease), border-color var(--dur-med); }
    .card:hover { transform: translateY(-3px); border-color: var(--accent); }
    .top { display: flex; flex-wrap: wrap; gap: var(--space-2); align-items: center; }
    .period { margin: 0; font-size: var(--fs-sm); color: var(--accent); font-weight: 600; }
    h3 { margin: 0; }
    .summary { margin: 0; flex: 1; }
    .tags { display: flex; flex-wrap: wrap; gap: var(--space-2); }
    button { align-self: flex-start; margin-top: var(--space-2); }
  `,
})
export class ProjectCard {
  readonly project = input.required<Project>();
  readonly open = output<Project>();
}
