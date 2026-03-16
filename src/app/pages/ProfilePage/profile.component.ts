import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService, UserAccount } from '../../services/auth.service';
import { BookingRequest } from '../../services/booking.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  currentUser: UserAccount | null = null;
  bookings: BookingRequest[] = [];

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }

    const raw = localStorage.getItem('travelhub_bookings');
    if (raw) {
      try {
        this.bookings = JSON.parse(raw);
      } catch {
        this.bookings = [];
      }
    }
  }

  get upcoming() {
    const now = new Date();
    return this.bookings.filter(b => new Date(b.travelDate) >= now);
  }

  get completed() {
    const now = new Date();
    return this.bookings.filter(b => new Date(b.travelDate) < now);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
