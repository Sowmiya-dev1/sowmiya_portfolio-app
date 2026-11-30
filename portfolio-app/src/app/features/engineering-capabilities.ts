import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CAPABILITIES } from '../data/capabilities.data';
import { SectionHeading } from '../shared/components/section-heading';
import { RevealOnScrollDirective } from '../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-engineering-capabilities',
  imports: [SectionHeading, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="capabilities" class="section" aria-labelledby="capabilities-title">
      <div class="container-app" appReveal>
        <app-section-heading eyebrow="Capabilities" title="Engineering Capabilities" headingId="capabilities-title" />
        <div class="grid">
          @for (c of capabilities; track c.title) {
            <article class="card">
              <i class="bi" [class]="'bi ' + c.icon" aria-hidden="true"></i>
              <h3>{{ c.title }}</h3>
              <p>{{ c.description }}</p>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; gap: var(--space-3); grid-template-columns: 1fr; }
    .card { padding: var(--space-4); background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); }
    i { color: var(--accent); font-size: 1.4rem; }
    h3 { margin: var(--space-2) 0 var(--space-1); font-size: 1.05rem; }
    p { margin: 0; }
    @media (min-width: 576px) { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (min-width: 1024px) { .grid { grid-template-columns: repeat(3, 1fr); } }
  `,
})
export class EngineeringCapabilities {
  protected readonly capabilities = CAPABILITIES;
}