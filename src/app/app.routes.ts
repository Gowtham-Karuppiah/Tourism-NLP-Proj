import { Routes } from '@angular/router';
import { PlaceholderComponent } from './pages/placeholder.component';
import { DestinationComponent } from './pages/DestinationPage/destination.component';
import { BookingComponent } from './pages/BookingPage/booking.component';
import { LoginComponent } from './pages/LoginPage/login.component';
import { ProfileComponent } from './pages/ProfilePage/profile.component';
import { DestinationDetailComponent } from './pages/DestinationDetailPage/destination-detail.component';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/HomePage/home.component').then(m => m.HomeComponent), data: { title: 'Home' } },
  { path: 'home', loadComponent: () => import('./pages/HomePage/home.component').then(m => m.HomeComponent), data: { title: 'Home' } },
  { path: 'packages', component: PlaceholderComponent, data: { pageName: 'Packages' } },
  { path: 'destinations', component: DestinationComponent, data: { title: 'Destinations' } },
  { path: 'destination/:destId/package/:pkgId', component: DestinationDetailComponent, data: { title: 'Package Details' } },
  { path: 'booking', component: BookingComponent, data: { pageName: 'Booking' } },
  { path: 'profile', component: ProfileComponent, data: { pageName: 'Profile' } },
  { path: 'login', component: LoginComponent, data: { pageName: 'Login' } },
  { path: 'about', component: PlaceholderComponent, data: { pageName: 'About Us' } },
  { path: 'contact', component: PlaceholderComponent, data: { pageName: 'Contact Us' } },
  { path: '**', redirectTo: '' }
];
