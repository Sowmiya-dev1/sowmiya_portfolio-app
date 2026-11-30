import { DOCUMENT } from '@angular/common';
import { Directive, ElementRef, HostListener, OnDestroy, afterNextRender, inject, output } from '@angular/core';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Keeps Tab focus inside a dialog, emits on Esc, moves focus into the dialog when it opens
 * and gives focus back to the element that opened it when it is removed.
 */
@Directive({ selector: '[appFocusTrap]', host: { tabindex: '-1' } })
export class FocusTrapDirective implements OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly doc = inject(DOCUMENT);
  private readonly opener = this.doc.activeElement as HTMLElement | null;

  /** Emits when Esc is pressed inside the dialog. */
  readonly trapEscape = output<void>();

  constructor() {
    this.doc.body.classList.add('scroll-locked');
    afterNextRender(() => {
      const first = this.focusable()[0];
      (first ?? this.host).focus();
    });
  }

  @HostListener('keydown', ['$event'])
  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.stopPropagation();
      this.trapEscape.emit();
      return;
    }
    if (event.key !== 'Tab') {
      return;
    }
    const items = this.focusable();
    if (items.length === 0) {
      event.preventDefault();
      this.host.focus();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const active = this.doc.activeElement;
    if (event.shiftKey && (active === first || active === this.host)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  ngOnDestroy(): void {
    this.doc.body.classList.remove('scroll-locked');
    this.opener?.focus?.();
  }

  private focusable(): HTMLElement[] {
    return Array.from(this.host.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
  }
}
