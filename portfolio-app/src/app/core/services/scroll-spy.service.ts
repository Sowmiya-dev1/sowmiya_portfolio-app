import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

/** Tracks which section is in view and scrolls to sections. */
@Injectable({ providedIn: 'root' })
export class ScrollSpyService {
  private readonly doc = inject(DOCUMENT);
  private observer?: IntersectionObserver;

  readonly activeId = signal('home');

  observe(ids: readonly string[]): void {
    this.observer?.disconnect();
    const win = this.doc.defaultView;
    if (!win || !('IntersectionObserver' in win)) {
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.activeId.set(entry.target.id);
          }
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const id of ids) {
      const el = this.doc.getElementById(id);
      if (el) {
        this.observer.observe(el);
      }
    }
  }

  scrollTo(id: string): void {
    const el = this.doc.getElementById(id);
    if (!el) {
      return;
    }
    const reduce = this.doc.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    this.activeId.set(id);
  }

  stop(): void {
    this.observer?.disconnect();
  }
}
