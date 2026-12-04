import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Sidebar } from '../sidebar/sidebar';
import { Navbar } from '../navbar/navbar';

@Component({
  imports: [RouterOutlet, Sidebar, Navbar],
  selector: 'app-main-layout',
  styleUrl: './main-layout.scss',
  templateUrl: './main-layout.html',
})
export class MainLayout {
  readonly isNavigationOpen = signal(false);
  toggleNavigation(): void{
    this.isNavigationOpen.update((isOpen)=> !isOpen);
  }
  closeNavigation(): void {
    this.isNavigationOpen.set(false);
  }
}
