import { Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';

/** Adds `reveal--in` once the element scrolls into view. Style lives in styles/_base.scss. */
@Directive({ selector: '[appReveal]' })
export class RevealOnScrollDirective implements OnInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const node = this.el;
    node.classList.add('reveal');
    if (typeof IntersectionObserver === 'undefined') {
      node.classList.add('reveal--in');
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          node.classList.add('reveal--in');
          this.observer?.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
