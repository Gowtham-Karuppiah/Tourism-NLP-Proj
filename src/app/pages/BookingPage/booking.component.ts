import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AuthService, UserAccount } from '../../services/auth.service';
import { BookingService, BookingRequest, BookingResponse } from '../../services/booking.service';
import { DestinationService, Destination, Package } from '../../services/destination.service';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css']
})
export class BookingComponent implements OnInit {
  currentUser: UserAccount | null = null;

  destinations: Destination[] = [];
  availablePackages: Package[] = [];

  selectedDestination?: Destination;
  selectedPackage?: Package;

  hotelOption = 'Standard';
  hotelOptions = ['Standard', 'Deluxe', 'Premium', 'No Hotel'];
  tripTypes = ['Family Trip', 'Honeymoon', 'Friends Tour', 'Solo Travel', 'Business Trip', 'Other'];

  bookingData = {
    destinationId: 0,
    packageId: 0,
    tripType: '',
    fullName: '',
    email: '',
    phone: '',
    city: '',
    emergencyContact: '',
    dietaryReqs: '',
    travelDate: '',
    people: 1,
    notes: ''
  };

  packagePrice: number = 0;
  destinationName = '';
  packageName = '';

  bookingError = '';
  bookingSuccess = '';
  isBooking = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private bookingService: BookingService,
    private destinationService: DestinationService
  ) { }

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    this.destinations = this.destinationService.getDestinations();

    this.route.queryParams.subscribe(params => {
      const destId = Number(params['destId']);
      const pkgId = Number(params['pkgId']);
      
      if (destId) {
        this.bookingData.destinationId = destId;
        this.onDestinationChange();
        
        if (pkgId) {
          this.bookingData.packageId = pkgId;
          this.onPackageChange();
        }
      }

      this.bookingData.fullName = this.currentUser?.username || this.bookingData.fullName;
      this.bookingData.email = this.currentUser?.email || this.bookingData.email;
    });
  }

  ensureUser() {
    this.currentUser = this.authService.getCurrentUser();
    return this.currentUser != null;
  }

  onDestinationChange() {
    this.bookingData.packageId = 0;
    this.availablePackages = [];
    this.packagePrice = 0;
    this.packageName = '';
    this.destinationName = '';
    this.selectedPackage = undefined;

    this.selectedDestination = this.destinations.find(d => d.id == this.bookingData.destinationId);
    if (this.selectedDestination) {
      this.destinationName = this.selectedDestination.name;
      this.availablePackages = this.selectedDestination.packages || [];
    }
  }

  onPackageChange() {
    this.selectedPackage = this.availablePackages.find(p => p.id == this.bookingData.packageId);
    if (this.selectedPackage) {
      this.packagePrice = this.selectedPackage.price;
      this.packageName = this.selectedPackage.name;
    } else {
      this.packagePrice = 0;
      this.packageName = '';
    }
  }

  get hotelSurcharge() {
    switch (this.hotelOption) {
      case 'Deluxe': return 0.15;
      case 'Premium': return 0.25;
      default: return 0;
    }
  }

  get totalAmount() {
    const base = this.packagePrice * (this.bookingData.people || 0);
    const hotelFactor = this.hotelSurcharge;
    return base + (base * hotelFactor);
  }

  validateForm(): string | null {
    if (!this.ensureUser()) return 'User login required. Please login first.';
    if (!this.bookingData.destinationId || !this.bookingData.packageId) return 'Select destination and package before booking.';
    if (!this.bookingData.tripType) return 'Please select a type of trip.';
    if (!this.bookingData.fullName.trim()) return 'Full name is required.';
    if (!this.bookingData.email.trim()) return 'Email is required.';
    if (!this.bookingData.phone.trim()) return 'Phone is required.';
    if (!this.bookingData.travelDate) return 'Travel date is required.';
    if (this.bookingData.people < 1) return 'Number of people should be at least 1.';
    return null;
  }

  submitBooking() {
    this.bookingError = '';
    this.bookingSuccess = '';

    const error = this.validateForm();
    if (error) {
      this.bookingError = error;
      // Scroll to top for error visibility
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const payload: BookingRequest = {
      destinationId: this.bookingData.destinationId,
      destinationName: this.destinationName,
      packageId: this.bookingData.packageId,
      packageName: this.packageName,
      tripType: this.bookingData.tripType,
      fullName: this.bookingData.fullName.trim(),
      email: this.bookingData.email.trim(),
      phone: this.bookingData.phone.trim(),
      travelDate: this.bookingData.travelDate,
      people: this.bookingData.people,
      city: this.bookingData.city.trim(),
      emergencyContact: this.bookingData.emergencyContact.trim(),
      dietaryReqs: this.bookingData.dietaryReqs.trim(),
      hotelOption: this.hotelOption,
      totalAmount: this.totalAmount,
      notes: this.bookingData.notes.trim()
    };

    this.isBooking = true;
    this.bookingService.bookTour(payload).subscribe({
      next: (result: BookingResponse) => {
        this.isBooking = false;
        if (result.success) {
          this.bookingSuccess = result.message;
          this.bookingError = '';
          this.saveBookingInStorage(payload);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          this.bookingError = result.message;
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      },
      error: () => {
        this.isBooking = false;
        this.bookingError = 'Booking failed due to network or service issue.';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  saveBookingInStorage(payload: BookingRequest) {
    const existing = localStorage.getItem('travelhub_bookings');
    let bookings: BookingRequest[] = [];
    if (existing) {
      try { bookings = JSON.parse(existing) as BookingRequest[]; } catch { bookings = []; }
    }
    bookings.push({ ...payload, notes: payload.notes });
    localStorage.setItem('travelhub_bookings', JSON.stringify(bookings));
    localStorage.setItem('travelhub_booking_status', 'booked');
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
