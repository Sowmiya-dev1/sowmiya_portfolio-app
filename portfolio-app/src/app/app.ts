import { ChangeDetectionStrategy, Component, OnDestroy, afterNextRender, inject } from '@angular/core';
import { ScrollSpyService } from './core/services/scroll-spy.service';
import { SeoService } from './core/services/seo.service';
import { About } from './features/about';
import { Contact } from './features/contact';
import { DesignPortfolio } from './features/design-portfolio';
import { Education } from './features/education';
import { EngineeringCapabilities } from './features/engineering-capabilities';
import { Experience } from './features/experience';
import { Hero } from './features/hero';
import { Projects } from './features/projects';
import { Skills } from './features/skills';
import { NAV_ITEMS } from './data/nav.data';
import { Footer } from './layout/footer';
import { Navbar } from './layout/navbar';
import { BackToTop } from './shared/components/back-to-top';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Footer,
    BackToTop,
    Hero,
    About,
    Experience,
    Skills,
    Projects,
    DesignPortfolio,
    EngineeringCapabilities,
    Education,
    Contact,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
})
export class App implements OnDestroy {
  private readonly spy = inject(ScrollSpyService);
  private readonly seo = inject(SeoService);

  constructor() {
    this.seo.init();
    // Section ids must match nav.data.ts (plus the two sections that are not in the navbar).
    afterNextRender(() => this.spy.observe([...NAV_ITEMS.map((n) => n.id), 'capabilities', 'education']));
  }

  ngOnDestroy(): void {
    this.spy.stop();
  }
}