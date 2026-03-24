import { Component, OnInit, ViewChild, CUSTOM_ELEMENTS_SCHEMA, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { register } from 'swiper/element/bundle';
import { RouterModule } from '@angular/router';

interface Destination {
  id: number;
  name: string;
  tagline: string;
  image: string;
  rating: number;
  reviews: number;
}

interface Testimonial {
  id: number;
  name: string;
  location: string;
  review: string;
  rating: number;
  image: string;
}

interface Experience {
  id: number;
  title: string;
  description: string;
  icon: string;
}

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
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  imports:[CommonModule , RouterModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA,],
  styleUrls: ['./home.component.css']
})



export class HomeComponent implements OnInit, AfterViewInit {
  categories: Category[] = [];
  experiences: Experience[] = [];


  @ViewChild('swiperContainer', { read: ElementRef }) swiperContainer?: ElementRef<any>;
  @ViewChild('testimonialSwiper', { read: ElementRef }) testimonialSwiper?: ElementRef<any>;

  destinations: Destination[] = [];
  testimonials: Testimonial[] = [];
  activeSlide_destination = 0;
  activeSlide_testimonial = 0;
  private swiper_dest: any;
  private swiper_testimonial: any;
  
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
    this.ensureSwiperElementsRegistered();
    // Defer initialization until the view is fully painted and custom elements are upgraded.
    queueMicrotask(() => {
      this.initSwiper();
      this.initTestimonialSwiper();
    });
  }

  private ensureSwiperElementsRegistered() {
    if (typeof customElements === 'undefined') {
      return;
    }

    if (!customElements.get('swiper-container')) {
      register();
    }
  }
  private initTestimonialSwiper() {
    const swiperEl = this.testimonialSwiper?.nativeElement;
    if (!swiperEl || typeof swiperEl.initialize !== 'function') {
      return;
    }
    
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
          this.updateActiveTestimonialSlide();
        }
      }
    };

    Object.assign(swiperEl, swiperParams);
    swiperEl.initialize();
    this.swiper_testimonial = swiperEl.swiper;
  }


  private initSwiper() {
    const swiperEl = this.swiperContainer?.nativeElement;
    if (!swiperEl || typeof swiperEl.initialize !== 'function') {
      return;
    }
    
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
    this.swiper_dest = swiperEl.swiper;
  }



  nextSlide() {
    if (this.swiper_dest) {
      this.swiper_dest.slideNext();
    }
  }

  prevSlide() {
    if (this.swiper_dest) {
      this.swiper_dest.slidePrev();
    }
  }

  goToSlide(index: number) {
    if (this.swiper_dest) {
      this.swiper_dest.slideToLoop(index);
    }
  }

  nextTestimonialSlide() {
    if (this.swiper_testimonial) {
      this.swiper_testimonial.slideNext();
    }
  }

  prevTestimonialSlide() {
    if (this.swiper_testimonial) {
      this.swiper_testimonial.slidePrev();
    }
  }

  goToTestimonialSlide(index: number) {
    if (this.swiper_testimonial) {
      this.swiper_testimonial.slideToLoop(index);
    }
  }



  private updateActiveSlide() {
    if (this.swiper_dest) {
      this.activeSlide_destination = this.swiper_dest.realIndex;
    }
  }

  private updateActiveTestimonialSlide() {
    if (this.swiper_testimonial) {
      this.activeSlide_testimonial = this.swiper_testimonial.realIndex;
    }
  }
}
