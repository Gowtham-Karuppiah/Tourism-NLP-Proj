import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Experience {
  id: number;
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-experiences',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-red-400 via-violet-300 to-blue-400">
      <div class="max-w-7xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-20">
          <h2 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Why Choose TravelHub?
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            We curate unforgettable experiences with premium services at every step of your journey
          </p>
        </div>

        <!-- Content Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <!-- Left: Text Content -->
          <div class="space-y-8">
            <div *ngFor="let exp of experiences; let i = index" 
                 class="flex gap-4 stagger-item" [style.animation-delay]="(i * 0.1) + 's'">
              <!-- Icon -->
              <div class="flex-shrink-0 pt-1">
                <div class="flex items-center justify-center h-14 w-14 rounded-full text-white shadow-lg">
                  <img src="{{ exp.icon }}" alt="{{ exp.title }} Icon" class="w-14 h-14 rounded">
                </div>
              </div>

              <!-- Text -->
              <div class="flex-1">
                <h3 class="text-lg font-bold text-gray-900 mb-2">{{ exp.title }}</h3>
                <p class="text-gray-600 leading-relaxed text-sm">{{ exp.description }}</p>
              </div>
            </div>
          </div>

          <!-- Right: Image Collage with Grid Layout -->
          <div class="grid grid-cols-2 gap-6 auto-rows-max">
            <!-- Top left - Medium image -->
            <div class="col-span-1 row-span-2">
              <div class="rounded-3xl overflow-hidden shadow-xl glass border border-white border-opacity-20 h-full">
                <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=500&fit=crop" 
                     alt="Travel planning" class="w-full h-full object-cover hover-scale">
              </div>
            </div>

            <!-- Top right - Larger image -->
            <div class="col-span-1">
              <div class="rounded-3xl overflow-hidden shadow-2xl glass h-64">
                <img src="switz.webp" 
                     alt="Happy traveler" class="w-full h-full object-cover hover-scale">
              </div>
            </div>

            <!-- Bottom right - Stats card and small image -->
            <div class="col-span-1 flex flex-col gap-6">
              <!-- Small image -->
              <div class="rounded-2xl overflow-hidden shadow-lg glass h-32">
                <img src="lake.jpeg" 
                     alt="Travel destinations" class="w-full h-full object-cover hover-scale">
              </div>

              <!-- Stats card -->
              <div class="bg-white rounded-2xl p-6 shadow-glass-lg glass border border-white border-opacity-20">
                <div class="text-center">
                  <div class="text-3xl font-bold text-primary-600 mb-1">50K+</div>
                  <p class="text-gray-600 text-sm font-medium">Happy Travelers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class ExperiencesComponent implements OnInit {
  experiences: Experience[] = [];

  ngOnInit() {
    this.experiences = [
      {
        id: 1,
        title: 'Flight Arrangements',
        description: 'We partner with major airlines to offer competitive prices and flexible booking options for all your travel needs.',
        icon: 'flight.png'
      },
      {
        id: 2,
        title: 'Hotel Bookings',
        description: 'Access to exclusive deals on 5-star hotels, boutique resorts, and unique accommodations worldwide.',
        icon: 'hotel.png'
      },
      {
        id: 3,
        title: 'Culinary Experiences',
        description: 'Guided food tours and reservations at the finest restaurants, tasting authentic local cuisines.',
        icon: 'food.webp'
      },
      {
        id: 4,
        title: 'Expert Local Guides',
        description: 'Meet passionate local guides who share insider knowledge and authentic experiences at each destination.',
        icon: 'guide.png'
      }
    ];
  }
}
