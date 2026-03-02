import { Routes } from '@angular/router';
import { HomeComponent } from './pages/HomePage/home.component';
import { PlaceholderComponent } from './pages/placeholder.component';
import { DestinationComponent } from './pages/DestinationPage/destination.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, data: { title: 'Home' } },
  { path: 'packages', component: PlaceholderComponent, data: { pageName: 'Packages' } },
  { path: 'destinations', component: DestinationComponent, data: { title: 'Destinations' } },
  { path: 'about', component: PlaceholderComponent, data: { pageName: 'About Us' } },
  { path: 'contact', component: PlaceholderComponent, data: { pageName: 'Contact Us' } },
  { path: '**', redirectTo: '' }
];
