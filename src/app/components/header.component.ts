import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <header class="fixed w-full top-0 z-50 glass backdrop-blur-md">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-20">
          <!-- Logo -->
          <div class="flex-shrink-0">
            <a routerLink="/" class="flex items-center gap-2">
              <div class="w-10 h-10  rounded-full flex items-center justify-center">
                <img src="travel_icon.png" alt="TravelHub Icon" class="w-18 h-18">
              </div>
              <span class="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">TravelHub</span>
            </a>
          </div>

          <!-- Navigation Links -->
          <div class="hidden md:flex items-center gap-8">
            <a routerLink="/" routerLinkActive="text-primary-600 font-semibold" [routerLinkActiveOptions]="{ exact: true }"
               class="text-gray-700 hover:text-primary-600 transition-colors">Home</a>
            <a routerLink="/packages" routerLinkActive="text-primary-600 font-semibold"
               class="text-gray-700 hover:text-primary-600 transition-colors">Packages</a>
            <a routerLink="/destinations" routerLinkActive="text-primary-600 font-semibold"
               class="text-gray-700 hover:text-primary-600 transition-colors">Destinations</a>
            <a routerLink="/about" routerLinkActive="text-primary-600 font-semibold"
               class="text-gray-700 hover:text-primary-600 transition-colors">About</a>
            <a routerLink="/contact" routerLinkActive="text-primary-600 font-semibold"
               class="text-gray-700 hover:text-primary-600 transition-colors">Contact</a>
          </div>

          <!-- CTA Button -->
          <button class="btn btn-primary hidden md:block">Book Now</button>

          <!-- Mobile menu button -->
          <button (click)="toggleMobileMenu()" class="md:hidden p-2">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>

        <!-- Mobile Menu -->
        <div *ngIf="mobileMenuOpen" class="md:hidden pb-4 space-y-2">
          <a routerLink="/" (click)="closeMobileMenu()" 
             class="block px-3 py-2 text-gray-700 hover:text-primary-600">Home</a>
          <a routerLink="/packages" (click)="closeMobileMenu()" 
             class="block px-3 py-2 text-gray-700 hover:text-primary-600">Packages</a>
          <a routerLink="/destinations" (click)="closeMobileMenu()" 
             class="block px-3 py-2 text-gray-700 hover:text-primary-600">Destinations</a>
          <a routerLink="/about" (click)="closeMobileMenu()" 
             class="block px-3 py-2 text-gray-700 hover:text-primary-600">About</a>
          <a routerLink="/contact" (click)="closeMobileMenu()" 
             class="block px-3 py-2 text-gray-700 hover:text-primary-600">Contact</a>
          <button class="btn btn-primary w-full mt-2">Book Now</button>
        </div>
      </nav>
    </header>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class HeaderComponent {
  mobileMenuOpen = false;

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu() {
    this.mobileMenuOpen = false;
  }
}
