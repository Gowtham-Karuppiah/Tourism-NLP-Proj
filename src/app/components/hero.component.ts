import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="relative w-full h-screen overflow-hidden flex items-center justify-center" style="background: url('hero_bg.jpeg') center/cover no-repeat;">
      <!-- Dark overlay for better text visibility -->
      <div class="absolute inset-0 bg-black/30"></div>

      <!-- Hero content with glass morphism -->
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl py-12 px-6 sm:px-8 lg:px-12 shadow-lg">
        <!-- Main heading -->
        <h1 class="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in">
          Explore the World
          <span class="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-pink-200">with Us</span>
        </h1>

        <!-- Subheading -->
        <p class="text-xl sm:text-2xl text-white text-opacity-90 mb-8 animate-slide-up">
          National • International • Local Adventures
        </p>

        <!-- Description -->
        <p class="text-lg sm:text-xl text-white text-opacity-80 mb-12 max-w-2xl mx-auto">
          Discover breathtaking destinations, create unforgettable memories, and experience the world like never before.
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style="animation-delay: 0.2s;">
          <button routerLink="/packages" class="btn btn-primary px-8 py-4 text-lg hover-lift">
            Explore Packages
          </button>
          <button class="btn btn-secondary px-8 py-4 text-lg hover-lift">
            Plan Your Trip
          </button>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class HeroComponent {}
