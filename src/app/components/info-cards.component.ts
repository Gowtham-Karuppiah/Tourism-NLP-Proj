import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface InfoCard {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-info-cards',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-300 via-blue-300 to-purple-300">
      <div class="max-w-7xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <h2 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Why Travelers Love Us
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience the TravelHub difference with our premium services and unbeatable offers
          </p>
        </div>

        <!-- Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div *ngFor="let card of cards; let i = index" 
               class="group stagger-item card-hover" [style.animation-delay]="(i * 0.1) + 's'">
            <div class="rounded-2xl p-8 h-full bg-white/5 backdrop-blur-2xl border border-white/20 shadow-2xl shadow-black/10 hover:bg-white/15 hover:shadow-xl hover:shadow-white/20 transition-all">
              <!-- Icon -->
              <div [ngClass]="card.color" 
                   class="w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <img src="{{ card.icon }}" alt="{{ card.title }} Icon" class="w-20 h-20 rounded-full">  
              </div>

              <!-- Content -->
              <h3 class="text-2xl font-bold text-gray-900 mb-3">{{ card.title }}</h3>
              <p class="text-gray-600 leading-relaxed">{{ card.description }}</p>

              <!-- Arrow -->
              <div class="mt-6 flex items-center gap-2 text-primary-600 font-semibold group-hover:gap-3 transition-all">
                <span>Learn more</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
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
export class InfoCardsComponent implements OnInit {
  cards: InfoCard[] = [];

  ngOnInit() {
    this.cards = [
      {
        id: 1,
        title: 'Affordable Pricing',
        description: 'Get the best rates on flights, hotels, and tour packages. We negotiate directly with suppliers to pass savings to you.',
        icon: 'afford.webp',
        color: 'bg-gradient-to-br from-blue-500 to-cyan-500'
      },
      {
        id: 2,
        title: 'Trusted by Travelers',
        description: 'Over 50,000 happy travelers have explored the world with us. Join our community of adventure seekers today.',
        icon: 'trust_1.png',
        color: 'bg-gradient-to-br from-green-500 to-emerald-500'
      },
      {
        id: 3,
        title: 'Custom Trip Planning',
        description: 'Our expert travel consultants design personalized itineraries tailored to your interests, budget, and preferences.',
        icon: 'trip.png',
        color: 'bg-gradient-to-br from-purple-500 to-pink-500'
      }
    ];
  }
}
