import { ChangeDetectionStrategy, Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-back-to-top',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (visible()) {
      <button type="button" class="top tap-44" aria-label="Back to top" (click)="toTop()">
        <i class="bi bi-arrow-up" aria-hidden="true"></i>
      </button>
    }
  `,
  styles: `
    .top { position: fixed; right: var(--space-3); bottom: var(--space-3); z-index: var(--z-top); display: grid; place-items: center; width: 48px; height: 48px; border: 1px solid var(--border); border-radius: 50%; background: var(--surface); color: var(--text); box-shadow: var(--shadow-md); cursor: pointer; }
    .top:hover { border-color: var(--accent); color: var(--accent); }
  `,
})
export class BackToTop {
  protected readonly visible = signal(false);

  @HostListener('window:scroll')
  protected onScroll(): void {
    this.visible.set(window.scrollY > 600);
  }

  protected toTop(): void {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }
}
