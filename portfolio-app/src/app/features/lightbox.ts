import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { DesignItem } from '../core/models/models';
import { FocusTrapDirective } from '../shared/directives/focus-trap.directive';

@Component({
  selector: 'app-lightbox',
  imports: [FocusTrapDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="backdrop" (click)="closed.emit()">
      <div
        class="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
        appFocusTrap
        (trapEscape)="closed.emit()"
        (keydown.arrowleft)="step(-1)"
        (keydown.arrowright)="step(1)"
        (click)="$event.stopPropagation()"
      >
        <header class="bar">
          <p class="count" aria-live="polite">{{ index() + 1 }} / {{ items().length }}</p>
          <button type="button" class="ctl tap-44" aria-label="Close image viewer" (click)="closed.emit()">
            <i class="bi bi-x-lg" aria-hidden="true"></i>
          </button>
        </header>
        <div class="stage" (pointerdown)="swipeStart($event)" (pointerup)="swipeEnd($event)" (pointercancel)="startX = null">
          <button type="button" class="ctl nav tap-44" aria-label="Previous image" (click)="step(-1)">
            <i class="bi bi-chevron-left" aria-hidden="true"></i>
          </button>
          <img [src]="current().src" [alt]="current().alt" [attr.width]="current().width" [attr.height]="current().height" decoding="async" draggable="false" />
          <button type="button" class="ctl nav tap-44" aria-label="Next image" (click)="step(1)">
            <i class="bi bi-chevron-right" aria-hidden="true"></i>
          </button>
        </div>
        <footer class="caption">
          <h3 id="lightbox-title">{{ current().title }}</h3>
          <p>{{ current().description }}</p>
        </footer>
      </div>
    </div>
  `,
  styles: `
    .backdrop { position: fixed; inset: 0; z-index: var(--z-modal); display: grid; place-items: center; padding: var(--space-2); background: rgb(5 8 20 / 88%); }
    .dialog { width: min(100%, 64rem); max-height: 100%; display: flex; flex-direction: column; background: var(--bg-elevated); color: var(--text); border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; }
    .dialog:focus { outline: none; }
    .bar { display: flex; align-items: center; justify-content: space-between; padding: var(--space-2) var(--space-3); }
    .count { margin: 0; font-size: var(--fs-sm); }
    .ctl { display: grid; place-items: center; border: 1px solid var(--border); border-radius: 50%; background: var(--surface); color: var(--text); cursor: pointer; flex: none; }
    .ctl:hover { border-color: var(--accent); }
    .stage { display: flex; align-items: center; justify-content: space-between; gap: var(--space-2); padding: 0 var(--space-2); min-height: 0; touch-action: pan-y; }
    .stage img { flex: 1; min-width: 0; width: auto; max-width: 100%; height: auto; max-height: 62vh; margin-inline: auto; object-fit: contain; user-select: none; }
    .caption { padding: var(--space-3); text-align: center; }
    .caption h3 { margin: 0 0 var(--space-1); }
    .caption p { margin: 0; }
  `,
})
export class Lightbox {
  /** Image items in the current filter. */
  readonly items = input.required<readonly DesignItem[]>();
  readonly index = input.required<number>();
  readonly indexChange = output<number>();
  readonly closed = output<void>();

  protected readonly current = computed(() => this.items()[this.index()]);
  protected startX: number | null = null;

  protected step(delta: number): void {
    const n = this.items().length;
    this.indexChange.emit((this.index() + delta + n) % n);
  }

  protected swipeStart(event: PointerEvent): void {
    this.startX = event.clientX;
  }

  protected swipeEnd(event: PointerEvent): void {
    if (this.startX === null) {
      return;
    }
    const dx = event.clientX - this.startX;
    this.startX = null;
    if (Math.abs(dx) >= 50) {
      this.step(dx < 0 ? 1 : -1);
    }
  }
}