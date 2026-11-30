import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DesignItem } from '../../core/models/models';

@Component({
  selector: 'app-design-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure class="card">
      @if (item().kind === 'video') {
        <video controls preload="metadata" playsinline [attr.aria-label]="item().alt">
          <source [src]="item().src" type="video/mp4" />
          <a [href]="item().src">Download the video</a>
        </video>
      } @else {
        <button type="button" class="thumb" (click)="open.emit(item())" [attr.aria-label]="'Open ' + item().title">
          <img [src]="item().thumb" [alt]="item().alt" [attr.width]="item().width" [attr.height]="item().height" loading="lazy" decoding="async" />
        </button>
      }
      <figcaption>
        <h3>{{ item().title }}</h3>
        <p>{{ item().description }}</p>
        @if (item().relatedExperienceId) {
          <a class="related" href="#experience" (click)="$event.preventDefault(); related.emit('experience')">Created at Shalomooty</a>
        }
      </figcaption>
    </figure>
  `,
  styles: `
    :host { display: block; }
    .card { margin: 0; overflow: hidden; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); transition: transform var(--dur-med) var(--ease), border-color var(--dur-med); }
    .card:hover { transform: translateY(-3px); border-color: var(--accent); }
    .thumb { display: block; width: 100%; padding: 0; border: 0; background: var(--bg-elevated); cursor: zoom-in; }
    img, video { display: block; width: 100%; height: auto; }
    video { aspect-ratio: 16 / 9; background: #000; }
    .related { display: inline-flex; align-items: center; min-height: 44px; font-size: var(--fs-sm); }
    figcaption { padding: var(--space-3); }
    h3 { margin: 0 0 var(--space-1); font-size: 1.05rem; }
    p { margin: 0; font-size: var(--fs-sm); }
  `,
})
export class DesignCard {
  readonly item = input.required<DesignItem>();
  readonly open = output<DesignItem>();
  readonly related = output<string>();
}
