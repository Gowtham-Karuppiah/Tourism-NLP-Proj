import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <footer class="bg-gradient-footer text-white">
      <!-- Rounded top -->
      <div class="relative">
        <div class="absolute -top-12 left-0 right-0 h-12 bg-gradient-footer rounded-t-3xl"></div>
      </div>

      <div class="pt-20 px-4 sm:px-6 lg:px-8">
        <div class="max-w-7xl mx-auto">
          <!-- Footer Content Grid -->
          <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <!-- About Us -->
            <div class="stagger-item">
              <h3 class="text-lg font-bold mb-4 flex items-center gap-2">
                <div class="w-8 h-8  rounded-full flex items-center justify-center">
                  <img src="travel_icon.png" alt="TravelHub Icon" class="w-15 h-15">
                </div>
                TravelHub
              </h3>
              <p class="text-white text-opacity-80 text-sm leading-relaxed mb-4">
                Discover the world's most amazing destinations with TravelHub. We curate unforgettable travel experiences for adventurers of all kinds.
              </p>
              <div class="flex gap-3">
                <a href="#" class="w-10 h-10 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full flex items-center justify-center transition-all">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M18.896 0H1.104C.494 0 0 .494 0 1.104v17.792C0 19.506.494 20 1.104 20h9.58v-7.745H7.076V9.237h3.608V7.01c0-3.578 2.191-5.525 5.378-5.525 1.529 0 2.846.114 3.227.165v3.743h-2.213c-1.738 0-2.074.827-2.074 2.038v2.671h4.145l-.539 4.018h-3.606V20h7.065c.61 0 1.104-.494 1.104-1.104V1.104C20 .494 19.506 0 18.896 0"></path>
                  </svg>
                </a>
                <a href="#" class="w-10 h-10 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full flex items-center justify-center transition-all">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M19.751 4.471c-.688.305-1.427.514-2.2.605.79-.473 1.395-1.223 1.682-2.116-.738.44-1.556.759-2.428.931-.697-.742-1.69-1.206-2.787-1.206-2.109 0-3.818 1.709-3.818 3.818 0 .3.034.592.101.873-3.176-.159-5.996-1.682-7.882-3.996-.331.568-.52 1.223-.52 1.926 0 1.325.675 2.495 1.701 3.182-.627-.02-1.217-.192-1.732-.48v.048c0 1.849 1.315 3.392 3.057 3.745-.32.088-.658.133-.008.147 2.051.157 3.827-.555 4.544-1.365.717-.81 1.075-1.864 1.028-3.024.783.575 1.751.916 2.793.916.35 0 .693-.026 1.029-.077-.681 2.181-2.584 3.767-4.86 3.812 1.531.953 3.362 1.52 5.362 1.52 6.434 0 9.944-5.327 9.944-9.945 0-.151-.003-.302-.011-.452.683-.492 1.277-1.108 1.745-1.81z"></path>
                  </svg>
                </a>
                <a href="#" class="w-10 h-10 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-full flex items-center justify-center transition-all">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 0c5.523 0 10 4.477 10 10s-4.477 10-10 10S0 15.523 0 10 4.477 0 10 0zm3.707 8.854l-2.561 1.25V7.5a1.25 1.25 0 10-2.5 0v2.604L5.585 8.854a1.25 1.25 0 10-1.67 1.842l4.375 3.75a1.25 1.25 0 001.67 0l4.375-3.75a1.25 1.25 0 10-1.67-1.842z"></path>
                  </svg>
                </a>
              </div>
            </div>

            <!-- Quick Links -->
            <div class="stagger-item">
              <h4 class="text-lg font-semibold mb-4">Quick Links</h4>
              <ul class="space-y-2 text-white text-opacity-80 text-sm">
                <li><a routerLink="/" class="hover:text-white transition-colors">Home</a></li>
                <li><a routerLink="/packages" class="hover:text-white transition-colors">Our Packages</a></li>
                <li><a routerLink="/destinations" class="hover:text-white transition-colors">Destinations</a></li>
                <li><a routerLink="/about" class="hover:text-white transition-colors">About Us</a></li>
                <li><a routerLink="/contact" class="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>

            <!-- Popular Destinations -->
            <div class="stagger-item">
              <h4 class="text-lg font-semibold mb-4">Popular Destinations</h4>
              <ul class="space-y-2 text-white text-opacity-80 text-sm">
                <li><a href="#" class="hover:text-white transition-colors">Bali, Indonesia</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Paris, France</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Delhi, India</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Tamil Nadu, India</a></li>
                <li><a href="#" class="hover:text-white transition-colors">Maldives</a></li>
              </ul>
            </div>

            <!-- Contact Info -->
            <div class="stagger-item">
              <h4 class="text-lg font-semibold mb-4">Get In Touch</h4>
              <ul class="space-y-3 text-white text-opacity-80 text-sm">
                <li class="flex items-start gap-3">
                  <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path>
                  </svg>
                  <span>123 Travel Street, Adventure City, AC 12345</span>
                </li>
                <li class="flex items-start gap-3">
                  <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.141.248.43.617.768.906.338.29.704.484 1.107.484.663 0 1.41-.256 2.103-.856.693-.6 1.424-1.427 2.07-2.231.645-.804 1.198-1.555 1.591-2.087.392-.53.738-.993 1.01-1.31.133-.16.248-.301.339-.41l.034-.05c.016-.02.035-.045.06-.076.087-.11.192-.249.313-.412.242-.336.443-.693.566-1.058a1 1 0 01.967-.748h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.141.248.43.617.768.906.338.29.704.484 1.107.484.663 0 1.41-.256 2.103-.856.693-.6 1.424-1.427 2.07-2.231.645-.804 1.198-1.555 1.591-2.087.392-.53.738-.993 1.01-1.31.133-.16.248-.301.339-.41l.034-.05c.016-.02.035-.045.06-.076.087-.11.192-.249.313-.412.242-.336.443-.693.566-1.058a1 1 0 01.967-.748h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.141.248.43.617.768.906.338.29.704.484 1.107.484.663 0 1.41-.256 2.103-.856.693-.6 1.424-1.427 2.07-2.231.645-.804 1.198-1.555 1.591-2.087.392-.53.738-.993 1.01-1.31.133-.16.248-.301.339-.41l.034-.05c.016-.02.035-.045.06-.076.087-.11.192-.249.313-.412.242-.336.443-.693.566-1.058a1 1 0 01.967-.748h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.141.248.43.617.768.906.338.29.704.484 1.107.484.663 0 1.41-.256 2.103-.856.693-.6 1.424-1.427 2.07-2.231.645-.804 1.198-1.555 1.591-2.087.392-.53.738-.993 1.01-1.31.133-.16.248-.301.339-.41l.034-.05c.016-.02.035-.045.06-.076.087-.11.192-.249.313-.412.242-.336.443-.693.566-1.058a1 1 0 01.967-.748h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.141.248.43.617.768.906.338.29.704.484 1.107.484.663 0 1.41-.256 2.103-.856.693-.6 1.424-1.427 2.07-2.231.645-.804 1.198-1.555 1.591-2.087.392-.53.738-.993 1.01-1.31.133-.16.248-.301.339-.41l.034-.05c.016-.02.035-.045.06-.076.087-.11.192-.249.313-.412.242-.336.443-.693.566-1.058a1 1 0 01.967-.748h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.141.248.43.617.768.906.338.29.704.484 1.107.484.663 0 1.41-.256 2.103-.856.693-.6 1.424-1.427 2.07-2.231.645-.804 1.198-1.555 1.591-2.087.392-.53.738-.993 1.01-1.31.133-.16.248-.301.339-.41l.034-.05c.016-.02.035-.045.06-.076.087-.11.192-.249.313-.412.242-.336.443-.693.566-1.058a1 1 0 01.967-.748h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.141.248.43.617.768.906.338.29.704.484 1.107.484.663 0 1.41-.256 2.103-.856.693-.6 1.424-1.427 2.07-2.231.645-.804 1.198-1.555 1.591-2.087.392-.53.738-.993 1.01-1.31.133-.16.248-.301.339-.41l.034-.05c.016-.02.035-.045.06-.076.087-.11.192-.249.313-.412.242-.336.443-.693.566-1.058a1 1 0 01.967-.748h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.14.248.43.617.768.906.338.29.704.484 1.107.484.663 0 1.41-.256 2.103-.856.693-.6 1.424-1.427 2.07-2.231z"></path>
                  </svg>
                  <span>+1 (555) 123-4567</span>
                </li>
                <li class="flex items-start gap-3">
                  <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
                  </svg>
                  <span>info@travelhub.com</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Divider -->
          <div class="border-t border-white border-opacity-10 py-8"></div>

          <!-- Bottom Footer -->
          <div class="flex flex-col md:flex-row justify-between items-center text-white text-opacity-80 text-sm">
            <p>&copy; {{ currentYear }} TravelHub. All rights reserved.</p>
            <div class="flex gap-6 mt-4 md:mt-0">
              <a href="#" class="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" class="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" class="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
