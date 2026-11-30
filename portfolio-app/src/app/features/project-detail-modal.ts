import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Project } from '../core/models/models';
import { TagChip } from '../shared/components/tag-chip';
import { FocusTrapDirective } from '../shared/directives/focus-trap.directive';

@Component({
  selector: 'app-project-detail-modal',
  imports: [TagChip, FocusTrapDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="backdrop" (click)="closed.emit()">
      <div
        class="dialog"
        role="dialog"
        aria-modal="true"
        [attr.aria-labelledby]="'pd-title-' + project().id"
        appFocusTrap
        (trapEscape)="closed.emit()"
        (click)="$event.stopPropagation()"
      >
        <header class="head">
          <div>
            @if (project().period) {
              <p class="period">{{ project().period }}</p>
            }
            <h3 [id]="'pd-title-' + project().id">{{ project().title }}</h3>
            @if (project().status === 'details-coming-soon') {
              <app-tag-chip [accent]="true">Case study details coming soon</app-tag-chip>
            } @else if (project().status === 'in-progress') {
              <app-tag-chip [accent]="true">Work in progress</app-tag-chip>
            }
          </div>
          <button type="button" class="close tap-44" aria-label="Close project details" (click)="closed.emit()">
            <i class="bi bi-x-lg" aria-hidden="true"></i>
          </button>
        </header>

        <div class="body">
          <p>{{ project().summary }}</p>

          @if (project().overview; as overview) {
            <h4>Overview</h4>
            <p>{{ overview }}</p>
          }
          @if (project().problem; as problem) {
            <h4>Problem statement</h4>
            <p>{{ problem }}</p>
          }
          @if (project().contribution?.length) {
            <h4>My contribution</h4>
            <ul>
              @for (c of project().contribution; track c) {
                <li>{{ c }}</li>
              }
            </ul>
          }
          <h4>Tech stack</h4>
          <div class="tags">
            @for (t of project().tech; track t) {
              <app-tag-chip>{{ t }}</app-tag-chip>
            }
          </div>
          @if (project().features?.length) {
            <h4>Main features</h4>
            <ul>
              @for (f of project().features; track f) {
                <li>{{ f }}</li>
              }
            </ul>
          }
          @if (project().challenges?.length) {
            <h4>Technical challenges</h4>
            <ul>
              @for (c of project().challenges; track c) {
                <li>{{ c }}</li>
              }
            </ul>
          }
          @if (project().solutions?.length) {
            <h4>Solutions</h4>
            <ul>
              @for (s of project().solutions; track s) {
                <li>{{ s }}</li>
              }
            </ul>
          }
          @if (project().metricNote; as metric) {
            <p class="metric">{{ metric }}</p>
          }
          @if (project().screenshots.length) {
            <h4>Screenshots</h4>
            @for (s of project().screenshots; track s.src) {
              <figure>
                <img [src]="s.src" [alt]="s.alt" width="640" height="400" loading="lazy" decoding="async" />
                <figcaption>{{ s.caption }}</figcaption>
              </figure>
            }
          }
          @if (project().links.length) {
            <h4>Links</h4>
            <ul class="links">
              @for (l of project().links; track l.url) {
                <li><a [href]="l.url" target="_blank" rel="noopener noreferrer">{{ l.label }}</a></li>
              }
            </ul>
          }
          @if (project().status === 'details-coming-soon') {
            <p class="soon">Full case study details are coming soon.</p>
          }
        </div>
      </div>
    </div>
  `,
  styles: `
    .backdrop { position: fixed; inset: 0; z-index: var(--z-modal); display: grid; place-items: center; padding: var(--space-3); background: rgb(5 8 20 / 75%); }
    .dialog { width: min(100%, 44rem); max-height: 90vh; display: flex; flex-direction: column; background: var(--bg-elevated); color: var(--text); border: 1px solid var(--border); border-radius: var(--radius-lg); box-shadow: var(--shadow-md); }
    .dialog:focus { outline: none; }
    .head { display: flex; justify-content: space-between; gap: var(--space-3); padding: var(--space-4); border-bottom: 1px solid var(--border); }
    .period { margin: 0; font-size: var(--fs-sm); color: var(--accent); font-weight: 600; }
    h3 { margin: var(--space-1) 0 var(--space-2); }
    .close { display: grid; place-items: center; flex: none; border: 1px solid var(--border); border-radius: 50%; background: var(--surface); color: var(--text); cursor: pointer; }
    .close:hover { border-color: var(--accent); }
    .body { padding: var(--space-4); overflow-y: auto; overscroll-behavior: contain; }
    .body > p:first-child { margin-top: 0; }
    h4 { margin: var(--space-4) 0 var(--space-2); font-size: 1rem; }
    ul { margin: 0; padding-left: 1.1rem; color: var(--text-muted); }
    .tags { display: flex; flex-wrap: wrap; gap: var(--space-2); }
    figure { margin: 0 0 var(--space-3); }
    figure img { display: block; width: 100%; height: auto; border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--surface); }
    figcaption { margin-top: var(--space-1); font-size: var(--fs-sm); color: var(--text-muted); font-style: italic; }
    .links { list-style: none; padding: 0; }
    .links a { display: inline-flex; align-items: center; min-height: 44px; }
    .soon, .metric { padding: var(--space-3); border: 1px dashed var(--border); border-radius: var(--radius-sm); }
  `,
})
export class ProjectDetailModal {
  readonly project = input.required<Project>();
  readonly closed = output<void>();
}