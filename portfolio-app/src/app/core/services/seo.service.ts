import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { PROFILE } from '../../data/profile.data';

/** Keeps the document title and description in sync with the profile data. Static tags live in index.html. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  init(): void {
    this.title.setTitle(`${PROFILE.name} | Software Developer, Angular Developer and UI Designer`);
    this.meta.updateTag({
      name: 'description',
      content: `${PROFILE.name}: ${PROFILE.roleLine}. ${PROFILE.tagline}`,
    });
  }
}
