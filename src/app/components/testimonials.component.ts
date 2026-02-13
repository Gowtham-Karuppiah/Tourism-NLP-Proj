import { Component, OnInit, ViewChild, CUSTOM_ELEMENTS_SCHEMA, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { register } from 'swiper/element/bundle';

register();

interface Testimonial {
  id: number;
  name: string;
  location: string;
  review: string;
  rating: number;
  image: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <section class="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-tr from-purple-400 via-pink-300 to-blue-300">
      <div class="max-w-7xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <h2 class="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            What Our Travelers Say
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Real experiences from real people who've explored the world with TravelHub
          </p>
        </div>

        <!-- Testimonials Carousel -->
        <div class="relative">
          <swiper-container 
            #testimonialSwiper
            init="false"
            class="w-full testimonials-swiper"
          >
            <swiper-slide *ngFor="let testimonial of testimonials" class="h-auto">
              <div class="h-full px-2">
                <div class="h-full rounded-2xl glass backdrop-blur-lg border border-white border-opacity-20 p-8 flex flex-col justify-between hover:scale-105 hover:bg-white/15 transition-transform duration-300">
                  <!-- Stars -->
                  <div class="flex gap-1 mb-4">
                    <span *ngFor="let i of [1,2,3,4,5]" 
                          [ngClass]="i <= testimonial.rating ? 'text-yellow-400' : 'text-gray-300'"
                          class="text-2xl">★</span>
                  </div>

                  <!-- Review Text -->
                  <p class="text-gray-700 leading-relaxed mb-8 flex-grow italic">
                    "{{ testimonial.review }}"
                  </p>

                  <!-- Author Info -->
                  <div class="flex items-center gap-4 pt-6 border-t border-white border-opacity-20">
                    <!-- Avatar -->
                    <div class="flex-shrink-0">
                      <img [src]="testimonial.image" 
                           [alt]="testimonial.name"
                           class="w-14 h-14 rounded-full object-cover border-2 border-primary-500">
                    </div>

                    <!-- Name & Location -->
                    <div>
                      <h4 class="font-bold text-gray-900">{{ testimonial.name }}</h4>
                      <p class="text-sm text-gray-600">{{ testimonial.location }}</p>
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
    ::ng-deep .testimonials-swiper {
      overflow: hidden !important;
    }
  `]
})
export class TestimonialsComponent implements OnInit, AfterViewInit {
  @ViewChild('testimonialSwiper') testimonialSwiper: any;
  
  testimonials: Testimonial[] = [];
  activeSlide = 0;
  private swiper: any;

  ngOnInit() {
    this.testimonials = [
      {
        id: 1,
        name: 'Sarah',
        location: 'Mumbai, India',
        review: 'TravelHub made our Bali trip absolutely unforgettable! The local guides were knowledgeable and friendly, and everything was perfectly organized.',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
      },
      {
        id: 2,
        name: 'Hitesh Choudhary',
        location: 'Rajasthan, India',
        review: 'The best travel experience I\'ve ever had. Every detail was thoughtfully planned, from flights to accommodations to unique dining experiences.',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
      },
      {
        id: 3,
        name: 'Rubisha',
        location: 'Tamil Nadu, India',
        review: 'Outstanding customer service and amazing deals on luxury hotels! I\'ve already booked my next trip with TravelHub.',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
      },
      {
        id: 4,
        name: 'James Rodriguez',
        location: 'Barcelona, Spain',
        review: 'A family vacation like no other! Our kids had the time of their lives with the curated activities and family-friendly accommodations.',
        rating: 4,
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
      },
      {
        id: 5,
        name: 'Ben Scholtz',
        location: 'Cape Town, South Africa',
        review: 'Seamless booking process and incredible support throughout my Tokyo adventure. Highly recommended for everyone!',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=100&h=100&fit=crop'
      },
      {
        id: 6,
        name: 'David Kumar',
        location: 'Delhi, India',
        review: 'Best travel partner for my Europe tour. The attention to detail and personalized service made all the difference.',
        rating: 5,
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
      }
    ];
  }

  ngAfterViewInit() {
    this.initSwiper();
  }

  private initSwiper() {
    const swiperEl = this.testimonialSwiper.nativeElement;
    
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
