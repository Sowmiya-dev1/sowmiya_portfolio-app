import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SKILL_GROUPS } from '../data/skills.data';
import { SectionHeading } from '../shared/components/section-heading';
import { TagChip } from '../shared/components/tag-chip';
import { RevealOnScrollDirective } from '../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-skills',
  imports: [SectionHeading, TagChip, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="skills" class="section" aria-labelledby="skills-title">
      <div class="container-app" appReveal>
        <app-section-heading eyebrow="Skills" title="Skills" headingId="skills-title" />
        <div class="grid">
          @for (group of groups; track group.id) {
            <article class="card">
              <h3>{{ group.title }}</h3>
              @if (group.note) {
                <p class="note">{{ group.note }}</p>
              }
              <ul>
                @for (s of group.skills; track s.name) {
                  <li>
                    @if (s.icon.kind === 'bi') {
                      <i class="bi" [class]="'bi ' + s.icon.src" aria-hidden="true"></i>
                    } @else {
                      <img [src]="s.icon.src" alt="" width="24" height="24" loading="lazy" decoding="async" />
                    }
                    <span>{{ s.name }}</span>
                    @if (s.label) {
                      <app-tag-chip [accent]="true">{{ s.label }}</app-tag-chip>
                    }
                  </li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; gap: var(--space-3); grid-template-columns: 1fr; }
    .card { padding: var(--space-4); background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); }
    h3 { margin: 0 0 var(--space-2); }
    .note { margin: 0 0 var(--space-2); font-size: var(--fs-sm); }
    ul { margin: 0; padding: 0; list-style: none; display: grid; gap: var(--space-2); }
    li { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); color: var(--text); }
    li i { color: var(--accent); font-size: 1.25rem; width: 24px; text-align: center; }
    li img { object-fit: contain; }
    @media (min-width: 576px) { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (min-width: 1024px) { .grid { grid-template-columns: repeat(4, 1fr); } }
  `,
})
export class Skills {
  protected readonly groups = SKILL_GROUPS;
}