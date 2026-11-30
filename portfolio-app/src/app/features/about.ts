import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE } from '../data/profile.data';
import { SectionHeading } from '../shared/components/section-heading';
import { TagChip } from '../shared/components/tag-chip';
import { RevealOnScrollDirective } from '../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-about',
  imports: [SectionHeading, TagChip, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="about" class="section" aria-labelledby="about-title">
      <div class="container-app" appReveal>
        <app-section-heading eyebrow="About" title="About me" headingId="about-title" />
        <div class="about__bio">
          @for (p of profile.bio; track p) {
            <p>{{ p }}</p>
          }
        </div>
        <ul class="about__facts" aria-label="Experience summary">
          @for (f of profile.facts; track f) {
            <li><app-tag-chip [accent]="true">{{ f }}</app-tag-chip></li>
          }
        </ul>
        <div class="band" role="group" aria-labelledby="band-title">
          <h3 id="band-title" class="band__title">Design + Engineering</h3>
          <div class="band__cols">
            <div>
              <h4><i class="bi bi-code-slash" aria-hidden="true"></i> Engineering</h4>
              <p>Enterprise web applications with Angular and TypeScript, dynamic forms, data tables and Elasticsearch-backed search.</p>
            </div>
            <div>
              <h4><i class="bi bi-palette" aria-hidden="true"></i> Design</h4>
              <p>UI design, branding, posters and social media assets created with Canva and Photoshop.</p>
            </div>
          </div>
          <p class="band__note">Working in both disciplines helps me build screens that are clear to use as well as sound to maintain.</p>
        </div>
      </div>
    </section>
  `,
  styles: `
    .about__bio { max-width: 46rem; }
    .about__bio p { margin: 0 0 var(--space-3); }
    .about__facts { display: flex; flex-wrap: wrap; gap: var(--space-2); margin: var(--space-3) 0 var(--space-5); padding: 0; list-style: none; }
    .band { padding: var(--space-4); border-radius: var(--radius-lg); background: var(--surface); border: 1px solid var(--border); border-left: 4px solid var(--accent-strong); }
    .band__title { margin: 0 0 var(--space-3); }
    .band__cols { display: grid; gap: var(--space-4); }
    h4 { margin: 0 0 var(--space-2); font-size: 1.05rem; }
    h4 i { color: var(--accent); margin-right: var(--space-1); }
    .band p { margin: 0; }
    .band__note { margin-top: var(--space-3) !important; color: var(--text) !important; }
    @media (min-width: 768px) { .band__cols { grid-template-columns: 1fr 1fr; } }
  `,
})
export class About {
  protected readonly profile = PROFILE;
}