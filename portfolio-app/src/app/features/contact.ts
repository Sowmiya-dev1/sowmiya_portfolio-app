import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTACT } from '../data/contact.data';
import { SectionHeading } from '../shared/components/section-heading';
import { RevealOnScrollDirective } from '../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-contact',
  imports: [SectionHeading, RevealOnScrollDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contact" class="section" aria-labelledby="contact-title">
      <div class="container-app" appReveal>
        <app-section-heading
          eyebrow="Contact"
          title="Contact"
          headingId="contact-title"
          lead="Open to conversations about software development and UI design work."
        />
        <div class="grid">
          <article class="card">
            <i class="bi bi-envelope" aria-hidden="true"></i>
            <h3>Email</h3>
            <a [href]="'mailto:' + contact.primaryEmail">{{ contact.primaryEmail }}</a>
          </article>
          <article class="card">
            <i class="bi bi-envelope-at" aria-hidden="true"></i>
            <h3>Secondary email</h3>
            <a [href]="'mailto:' + contact.secondaryEmail">{{ contact.secondaryEmail }}</a>
          </article>
          <article class="card">
            <i class="bi bi-linkedin" aria-hidden="true"></i>
            <h3>LinkedIn</h3>
            <a [href]="contact.linkedin" target="_blank" rel="noopener noreferrer">Sowmiya Krishnan on LinkedIn</a>
          </article>
          <article class="card">
            <i class="bi bi-github" aria-hidden="true"></i>
            <h3>GitHub</h3>
            <a [href]="contact.github" target="_blank" rel="noopener noreferrer">Sowmiya-dev1 on GitHub</a>
          </article>
        </div>
        <p class="cta">
          <a class="btn-app btn-app--primary" [href]="contact.resumePath" download><i class="bi bi-download" aria-hidden="true"></i> Download Resume</a>
        </p>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; gap: var(--space-3); grid-template-columns: 1fr; }
    .card { padding: var(--space-4); background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); min-width: 0; }
    .card i { color: var(--accent); font-size: 1.4rem; }
    h3 { margin: var(--space-2) 0; font-size: 1.05rem; }
    .card a { display: inline-flex; align-items: center; min-height: 44px; overflow-wrap: anywhere; }
    .cta { margin-top: var(--space-4); }
    .cta a { color: #fff; }
    @media (min-width: 576px) { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (min-width: 1024px) { .grid { grid-template-columns: repeat(4, 1fr); } }
  `,
})
export class Contact {
  protected readonly contact = CONTACT;
}