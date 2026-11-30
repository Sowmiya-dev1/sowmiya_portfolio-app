import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ScrollSpyService } from '../core/services/scroll-spy.service';
import { DESIGN_CATEGORY_ORDER, DESIGN_ITEMS, DESIGN_TOOLS_NOTE } from '../data/design-gallery.data';
import { DesignItem } from '../core/models/models';
import { DesignCard } from '../shared/components/design-card';
import { SectionHeading } from '../shared/components/section-heading';
import { RevealOnScrollDirective } from '../shared/directives/reveal-on-scroll.directive';
import { FilterBar } from './filter-bar';
import { Lightbox } from './lightbox';

const ALL = 'All Designs';

@Component({
  selector: 'app-design-portfolio',
  imports: [SectionHeading, FilterBar, DesignCard, Lightbox, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="design" class="section" aria-labelledby="design-title">
      <div class="container-app" appReveal>
        <app-section-heading
          eyebrow="Design"
          title="Design Portfolio"
          headingId="design-title"
          lead="Design and engineering together are a strength: I design the interface and build it. Selected branding, graphic design, social media and video work."
        />
        <p class="tools">Tools: {{ tools }}</p>
        <app-filter-bar [filters]="filters()" [active]="active()" (select)="active.set($event)" />
        <div class="masonry">
          @for (item of visible(); track item.id) {
            <div class="cell">
              <app-design-card [item]="item" (open)="openItem($event)" (related)="spy.scrollTo($event)" />
            </div>
          }
        </div>
      </div>
    </section>
    @if (lightboxIndex() !== null) {
      <app-lightbox [items]="images()" [index]="lightboxIndex()!" (indexChange)="lightboxIndex.set($event)" (closed)="lightboxIndex.set(null)" />
    }
  `,
  styles: `
    .tools { margin: 0 0 var(--space-3); font-size: var(--fs-sm); }
    .masonry { column-count: 1; column-gap: var(--space-3); }
    .cell { break-inside: avoid; margin-bottom: var(--space-3); }
    @media (min-width: 576px) { .masonry { column-count: 2; } }
    @media (min-width: 1024px) { .masonry { column-count: 3; } }
  `,
})
export class DesignPortfolio {
  protected readonly spy = inject(ScrollSpyService);
  protected readonly tools = DESIGN_TOOLS_NOTE;
  protected readonly active = signal<string>(ALL);
  protected readonly lightboxIndex = signal<number | null>(null);

  /** Only categories that have at least one item get a button. */
  protected readonly filters = computed<string[]>(() => [
    ALL,
    ...DESIGN_CATEGORY_ORDER.filter((c) => DESIGN_ITEMS.some((i) => i.category === c)),
  ]);

  protected readonly visible = computed(() =>
    this.active() === ALL ? DESIGN_ITEMS : DESIGN_ITEMS.filter((i) => i.category === this.active()),
  );

  protected readonly images = computed(() => this.visible().filter((i) => i.kind === 'image'));

  protected openItem(item: DesignItem): void {
    const idx = this.images().findIndex((i) => i.id === item.id);
    if (idx >= 0) {
      this.lightboxIndex.set(idx);
    }
  }
}