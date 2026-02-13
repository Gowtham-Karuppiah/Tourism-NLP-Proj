import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-placeholder',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center px-4">
      <div class="text-center max-w-2xl">
        <div class="mb-8">
          <svg class="w-24 h-24 mx-auto text-primary-600 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
        </div>

        <h1 class="text-5xl font-bold text-gray-900 mb-4">Page Under Construction</h1>
        <p class="text-xl text-gray-600 mb-8">
          This page is coming soon! We're working hard to bring you amazing content.
        </p>

        <div class="bg-white rounded-2xl p-8 glass backdrop-blur-lg mb-8">
          <p class="text-gray-700 mb-6">
            Want to see this page fully implemented? Just ask me to build it out!
          </p>
          <p class="text-sm text-gray-600">
            I can create custom content and features for any page. Simply provide a description of what you'd like to see on the <strong>{{ pageName }}</strong> page.
          </p>
        </div>

        <a routerLink="/" class="inline-block btn btn-primary">
          ← Back to Home
        </a>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class PlaceholderComponent {
  pageName: string = '';

  constructor(private route: ActivatedRoute) {
    this.route.data.subscribe(data => {
      this.pageName = data['pageName'] || 'This';
    });
  }
}
