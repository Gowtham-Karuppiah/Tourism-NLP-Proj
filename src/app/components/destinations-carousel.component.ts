import { Component, OnInit, ViewChild, CUSTOM_ELEMENTS_SCHEMA, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { register } from 'swiper/element/bundle';

register();

interface Destination {
  id: number;
  name: string;
  tagline: string;
  image: string;
  rating: number;
  reviews: number;
}

@Component({
  selector: 'app-destinations-carousel',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <section class="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-tr from-violet-300 via-red-300 to-pink-300">
      <div class="max-w-7xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <h2 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 animate-slide-down">
            Popular Destinations
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the world's most sought-after travel destinations
          </p>
        </div>

        <!-- Carousel Container -->
        <div class="relative">
          <swiper-container 
            #swiperContainer
            init="false"
            class="w-full destination-swiper"
          >
            <swiper-slide *ngFor="let destination of destinations" class="h-auto">
              <div class="group cursor-pointer h-full px-2">
                <div class="relative rounded-2xl overflow-hidden h-80 glass backdrop-blur-lg border border-white border-opacity-20 transition-all duration-300 hover:shadow-glass-lg">
                  <!-- Image -->
                  <div class="absolute inset-0 bg-cover bg-center"
                       [style.background-image]="'url(' + destination.image + ')'">
                    <div class="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300"></div>
                  </div>

                  <!-- Content -->
                  <div class="relative h-full flex flex-col justify-end p-6 text-white">
                    <h3 class="text-2xl font-bold mb-2">{{ destination.name }}</h3>
                    <p class="text-white text-opacity-90 mb-4">{{ destination.tagline }}</p>

                    <!-- Rating -->
                    <div class="flex items-center gap-2">
                      <div class="flex gap-1">
                        <span *ngFor="let i of [1,2,3,4,5]" 
                              [ngClass]="i <= destination.rating ? 'text-yellow-300' : 'text-gray-400'">
                          ★
                        </span>
                      </div>
                      <span class="text-sm text-white text-opacity-80">({{ destination.reviews }} reviews)</span>
                    </div>
                  </div>
                </div>
              </div>
            </swiper-slide>
          </swiper-container>

          <!-- Navigation Buttons -->
          <button (click)="prevSlide()" 
                  class="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 lg:-translate-x-12 z-10 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-primary-600 hover:shadow-glass-lg transition-all hover:scale-110">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>

          <button (click)="nextSlide()" 
                  class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 lg:translate-x-12 z-10 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-primary-600 hover:shadow-glass-lg transition-all hover:scale-110">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
        </div>

        <!-- Dots -->
        <div class="flex justify-center gap-2 mt-8">
          <button *ngFor="let i of [0,1,2,3,4,5]; let idx = index"
                  (click)="goToSlide(idx)"
                  [ngClass]="idx === activeSlide ? 'w-8 bg-primary-600' : 'w-3 bg-gray-300'"
                  class="h-3 rounded-full transition-all duration-300"></button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }
    ::ng-deep .destination-swiper {
      overflow: hidden !important;
    }
  `]
})
export class DestinationsCarouselComponent implements OnInit, AfterViewInit {
  @ViewChild('swiperContainer') swiperContainer: any;
  
  destinations: Destination[] = [];
  activeSlide = 0;
  private swiper: any;

  ngOnInit() {
    this.destinations = [
      {
        id: 1,
        name: 'Bali, Indonesia',
        tagline: 'Tropical paradise with stunning beaches',
        image: 'bali.png',
        rating: 5,
        reviews: 328
      },
      {
        id: 2,
        name: 'Paris, France',
        tagline: 'The City of Love and Lights',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=500&fit=crop',
        rating: 5,
        reviews: 512
      },
      {
        id: 3,
        name: 'Varanasi, India',
        tagline: 'Modern technology meets ancient culture',
        image: 'varanasi.webp',
        rating: 5,
        reviews: 445
      },
      {
        id: 4,
        name: 'Madurai, India',
        tagline: 'The city that never sleeps',
        image: 'madurai.jpg',
        rating: 4,
        reviews: 623
      },
      {
        id: 5,
        name: 'Maldives',
        tagline: 'Luxury overwater bungalows and coral reefs',
        image: 'maldives.jpg',
        rating: 5,
        reviews: 387
      },
      {
        id: 6,
        name: 'Barcelona, Spain',
        tagline: 'Gothic architecture and Mediterranean beaches',
        image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&h=500&fit=crop',
        rating: 4,
        reviews: 289
      }
    ];
  }

  ngAfterViewInit() {
    this.initSwiper();
  }

  private initSwiper() {
    const swiperEl = this.swiperContainer.nativeElement;
    
    const swiperParams = {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      speed: 800,
      grabCursor: true,
      keyboard: {
        enabled: true,
      },
      autoplay: {
        delay: 5000,
        disableOnInteraction: true,
        pauseOnMouseEnter: true,
      },
      navigation: {
        enabled: false,
      },
      pagination: {
        enabled: false,
      },
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
      },
      on: {
        slideChange: () => {
          this.updateActiveSlide();
        }
      }
    };

    Object.assign(swiperEl, swiperParams);
    swiperEl.initialize();
    this.swiper = swiperEl.swiper;
  }

  nextSlide() {
    if (this.swiper) {
      this.swiper.slideNext();
    }
  }

  prevSlide() {
    if (this.swiper) {
      this.swiper.slidePrev();
    }
  }

  goToSlide(index: number) {
    if (this.swiper) {
      this.swiper.slideToLoop(index);
    }
  }

  private updateActiveSlide() {
    if (this.swiper) {
      this.activeSlide = this.swiper.realIndex;
    }
  }
}
