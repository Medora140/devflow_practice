import { Component, computed, inject, input, output, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, NavigationEnd } from '@angular/router';
import { filter, map } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-navbar',
  styleUrl: './navbar.scss',
  templateUrl: './navbar.html',
})
export class Navbar {
  private readonly router = inject(Router);
  readonly searchTerm = signal('');
  readonly navigationOpen = input(false);
  readonly navigationToggle = output<void>();

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event)=> event.urlAfterRedirects),
    ),
    {initialValue: this.router.url},
  );

  readonly pageTitle = computed(()=>{
    const path = this.currentUrl().split('?')[0];
    if(path.startsWith('/projects')) return 'Projects';
    if(path.startsWith('/tasks')) return 'My Tasks';
    if(path.startsWith('/team')) return 'Team';
    if(path.startsWith('/settings')) return 'Settings';
    return 'Overview';
  });
  searchTasks(event: Event): void {
    event.preventDefault();
    const query = this.searchTerm().trim();
  }
}
