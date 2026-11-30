import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ScrollSpyService } from '../core/services/scroll-spy.service';
import { EXPERIENCE } from '../data/experience.data';
import { SectionHeading } from '../shared/components/section-heading';
import { TimelineItem } from '../shared/components/timeline-item';
import { RevealOnScrollDirective } from '../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-experience',
  imports: [SectionHeading, TimelineItem, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="experience" class="section" aria-labelledby="experience-title">
      <div class="container-app" appReveal>
        <app-section-heading eyebrow="Experience" title="Experience" headingId="experience-title" />
        <div class="timeline">
          @for (entry of entries; track entry.id) {
            <app-timeline-item [entry]="entry" (navigate)="spy.scrollTo($event)" />
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .timeline { max-width: 52rem; margin-left: 7px; }
  `,
})
export class Experience {
  protected readonly spy = inject(ScrollSpyService);
  protected readonly entries = EXPERIENCE;
}