import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { Project } from '../core/models/models';
import { PROJECTS } from '../data/projects.data';
import { ProjectCard } from '../shared/components/project-card';
import { SectionHeading } from '../shared/components/section-heading';
import { RevealOnScrollDirective } from '../shared/directives/reveal-on-scroll.directive';
import { ProjectDetailModal } from './project-detail-modal';

@Component({
  selector: 'app-projects',
  imports: [SectionHeading, ProjectCard, ProjectDetailModal, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="projects" class="section" aria-labelledby="projects-title">
      <div class="container-app" appReveal>
        <app-section-heading eyebrow="Projects" title="Featured Software Projects" headingId="projects-title" />
        <div class="grid">
          @for (p of professional(); track p.id) {
            <app-project-card [project]="p" (open)="selected.set($event)" />
          }
        </div>
        <h3 class="sub">Personal projects</h3>
        <div class="grid">
          @for (p of personal(); track p.id) {
            <app-project-card [project]="p" (open)="selected.set($event)" />
          }
        </div>
      </div>
    </section>
    @if (selected(); as project) {
      <app-project-detail-modal [project]="project" (closed)="selected.set(null)" />
    }
  `,
  styles: `
    .grid { display: grid; gap: var(--space-3); grid-template-columns: 1fr; }
    .sub { margin: var(--space-5) 0 var(--space-3); }
    @media (min-width: 768px) { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (min-width: 1100px) { .grid { grid-template-columns: repeat(3, 1fr); } }
  `,
})
export class Projects {
  protected readonly selected = signal<Project | null>(null);
  protected readonly professional = computed(() => PROJECTS.filter((p) => p.kind === 'professional'));
  protected readonly personal = computed(() => PROJECTS.filter((p) => p.kind === 'personal'));
}