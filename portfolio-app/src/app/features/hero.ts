import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ScrollSpyService } from '../core/services/scroll-spy.service';
import { PROFILE } from '../data/profile.data';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="home" class="section hero" aria-labelledby="home-title">
      <div class="container-app hero__grid">
        <div class="hero__text">
          <p class="hero__role">{{ profile.roleLine }}</p>
          <h1 id="home-title">{{ profile.name }}</h1>
          <p class="hero__headline">{{ profile.headline }}</p>
          <p class="hero__tagline">{{ profile.tagline }}</p>
          <div class="hero__cta">
            <a class="btn-app btn-app--primary" href="#projects" (click)="go($event, 'projects')">View Projects</a>
            <a class="btn-app" href="#design" (click)="go($event, 'design')">Design Portfolio</a>
            <a class="btn-app" [href]="profile.resumePath" download><i class="bi bi-download" aria-hidden="true"></i> Download Resume</a>
          </div>
        </div>
        <div class="hero__media">
          <img
            [src]="profile.avatar.src"
            [alt]="profile.avatar.alt"
            [attr.width]="profile.avatar.width"
            [attr.height]="profile.avatar.height"
            loading="eager"
            fetchpriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero { padding-top: var(--space-5); }
    .hero__grid { display: grid; gap: var(--space-5); align-items: center; }
    .hero__role { margin: 0 0 var(--space-2); font-size: var(--fs-sm); font-weight: 600; letter-spacing: 0.04em; color: var(--accent); }
    h1 { margin: 0 0 var(--space-3); }
    .hero__headline { margin: 0 0 var(--space-2); font-size: var(--fs-lg); color: var(--text); }
    .hero__tagline { margin: 0 0 var(--space-4); max-width: 38rem; }
    .hero__cta { display: flex; flex-wrap: wrap; gap: var(--space-3); }
    .hero__media { justify-self: center; width: min(100%, 18rem); padding: var(--space-3); border-radius: var(--radius-lg); background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow-md); }
    .hero__media img { display: block; width: 100%; height: auto; }
    @media (min-width: 768px) {
      .hero__grid { grid-template-columns: 1.4fr 1fr; }
      .hero__media { justify-self: end; width: min(100%, 22rem); }
    }
  `,
})
export class Hero {
  private readonly spy = inject(ScrollSpyService);
  protected readonly profile = PROFILE;

  protected go(event: Event, id: string): void {
    event.preventDefault();
    this.spy.scrollTo(id);
  }
}