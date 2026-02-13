import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../components/hero.component';
import { TourCategoriesComponent } from '../components/tour-categories.component';
import { DestinationsCarouselComponent } from '../components/destinations-carousel.component';
import { ExperiencesComponent } from '../components/experiences.component';
import { TestimonialsComponent } from '../components/testimonials.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    TourCategoriesComponent,
    DestinationsCarouselComponent,
    ExperiencesComponent,
    TestimonialsComponent,
  ],
  template: `
    <div class="w-full">
      <!-- Hero Section -->
      <app-hero></app-hero>


      <!-- Popular Destinations Carousel -->
      <app-destinations-carousel></app-destinations-carousel>

      <!-- Tour Categories Section -->
      <app-tour-categories></app-tour-categories>

      <!-- Experiences Section -->
      <app-experiences></app-experiences>

      <!-- Testimonials Carousel -->
      <app-testimonials></app-testimonials>

      
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class HomeComponent {}
