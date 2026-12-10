import { Component, input, output, signal } from '@angular/core';
@Component({
  imports: [],
  selector: 'app-navbar',
  styleUrl: './navbar.scss',
  templateUrl: './navbar.html',
})
export class Navbar {
  readonly searchTerm = signal('');
  readonly navigationOpen = input(false);
  readonly navigationToggle = output<void>();
  readonly pageTitle = 'Dashboard';
}
