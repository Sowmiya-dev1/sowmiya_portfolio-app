import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTACT } from '../data/contact.data';
import { PROFILE } from '../data/profile.data';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly name = PROFILE.name;
  protected readonly title = PROFILE.roleLine;
  protected readonly contact = CONTACT;
  protected readonly year = new Date().getFullYear();
}
