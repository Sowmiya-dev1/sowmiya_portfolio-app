import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CERTIFICATES, EDUCATION } from '../data/education.data';
import { SectionHeading } from '../shared/components/section-heading';
import { TagChip } from '../shared/components/tag-chip';
import { RevealOnScrollDirective } from '../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-education',
  imports: [SectionHeading, TagChip, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="education" class="section" aria-labelledby="education-title">
      <div class="container-app" appReveal>
        <app-section-heading eyebrow="Education" title="Education" headingId="education-title" />
        <div class="cols">
          <div>
            <h3>Degrees</h3>
            @for (e of education; track e.id) {
              <article class="card">
                <p class="period">{{ e.period }}</p>
                <h4>{{ e.degree }}</h4>
                <p class="inst">{{ e.institution }}@if (e.place) {, {{ e.place }}}</p>
                <app-tag-chip [accent]="true">{{ e.result }}</app-tag-chip>
              </article>
            }
          </div>
          <div>
            <h3>Certificates</h3>
            @for (c of certificates; track c.id) {
              <article class="card">
                <h4>{{ c.title }}</h4>
                <p>{{ c.detail }}</p>
              </article>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .cols { display: grid; gap: var(--space-4); }
    h3 { margin: 0 0 var(--space-3); }
    .card { margin-bottom: var(--space-3); padding: var(--space-4); background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); }
    h4 { margin: 0 0 var(--space-1); font-size: 1.1rem; }
    .period { margin: 0; font-size: var(--fs-sm); font-weight: 600; color: var(--accent); }
    .inst { margin: 0 0 var(--space-2); color: var(--text); }
    .card p:last-child { margin-bottom: 0; }
    @media (min-width: 768px) { .cols { grid-template-columns: 1fr 1fr; } }
  `,
})
export class Education {
  protected readonly education = EDUCATION;
  protected readonly certificates = CERTIFICATES;
}