import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Category {
  id: number;
  title: string;
  description: string;
  price: string;
  image: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-tour-categories',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-300 via-green-300 to-orange-300">
      <div class="max-w-7xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-20">
          <h2 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 animate-slide-down">
            Tour Categories
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto animate-slide-up">
            Choose from our carefully curated selection of international, national, and local adventure packages
          </p>
        </div>

        <!-- Categories Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div *ngFor="let category of categories; let i = index" 
               class="group card-hover">
            <div class="relative rounded-2xl overflow-hidden h-80 glass backdrop-blur-lg border border-white border-opacity-20">
              <!-- Background Image -->
              <div class="absolute inset-0 bg-cover bg-center" 
                   [style.background-image]="'url(/' + category.image + ')'">
                <div class="absolute inset-0" [ngClass]="category.color" style="opacity: 0.3;"></div>
              </div>

              <!-- Content -->
              <div class="relative h-full flex flex-col justify-end p-8 text-white">
                <!-- Icon -->
                

                <!-- Text Content -->
                <h3 class="text-2xl font-bold mb-2">{{ category.title }}</h3>
                <p class="text-white text-opacity-90 mb-4 leading-relaxed">{{ category.description }}</p>

                <!-- Price/Duration -->
                <div class="flex items-center justify-between pt-4 border-t border-white border-opacity-20">
                  <span class="text-lg font-semibold">{{ category.price }}</span>
                  <button class="px-6 py-2 bg-white bg-opacity-20 hover:bg-opacity-40 rounded-full backdrop-blur-md transition-all font-semibold">
                    Learn More →
                  </button>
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
export class TourCategoriesComponent implements OnInit {
  categories: Category[] = [];

  ngOnInit() {
    this.categories = [
      {
        id: 1,
        title: 'International Tours',
        description: 'Explore iconic destinations across the globe. From the Eiffel Tower to the Great Wall of China, we curate unforgettable experiences.',
        price: 'From ₹40,000',
        image: 'international.webp',
        icon: '<path fill-rule="evenodd" d="M3 6a3 3 0 013-3h10a1 1 0 0.82.45l2.915 5.07a1 1 0 010 1.1l-2.915 5.07A1 1 0 0116 13H6a3 3 0 01-3-3V6z" clip-rule="evenodd" />',
        color: 'bg-gradient-to-br from-blue-500 to-cyan-500 bg-opacity-40'
      },
      {
        id: 2,
        title: 'National Tours',
        description: 'Discover the hidden gems of your country. Experience local culture, stunning landscapes, and authentic experiences.',
        price: 'From ₹10,000',
        image: 'national.jpg',
        icon: '<path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-2.21 0-4 1.79-4 4h8c0-2.21-1.79-4-4-4z" />',
        color: 'bg-gradient-to-br from-green-400 to-emerald-400 bg-opacity-30'
      },
      {
        id: 3,
        title: 'Local & State Trips',
        description: 'Weekend getaways and day trips. Perfect for quick escapes, family outings, and local adventures in your region.',
        price: 'From ₹2,500',
        image: 'local.webp',
        icon: '<path fill-rule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clip-rule="evenodd" />',
        color: 'bg-gradient-to-br from-orange-400 to-red-400 bg-opacity-30'
      }
    ];
  }
}
