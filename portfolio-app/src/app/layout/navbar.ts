import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { ScrollSpyService } from '../core/services/scroll-spy.service';
import { ThemeService } from '../core/services/theme.service';
import { NAV_ITEMS } from '../data/nav.data';
import { PROFILE } from '../data/profile.data';

@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  private readonly spy = inject(ScrollSpyService);
  protected readonly themeService = inject(ThemeService);

  protected readonly items = NAV_ITEMS;
  protected readonly name = PROFILE.name;
  protected readonly resumePath = PROFILE.resumePath;
  protected readonly activeId = this.spy.activeId;
  protected readonly menuOpen = signal(false);

  protected go(event: Event, id: string): void {
    event.preventDefault();
    this.menuOpen.set(false);
    this.spy.scrollTo(id);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  @HostListener('document:keydown.escape')
  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
