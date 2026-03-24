import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AuthService, UserAccount } from '../../services/auth.service';
import { BookingService, BookingRequest } from '../../services/booking.service';
import { DestinationService, Destination, Package } from '../../services/destination.service';
import { PaymentService } from '../../services/payment.service';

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
    private destinationService: DestinationService,
    private paymentService: PaymentService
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

  async submitBooking() {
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
      notes: this.bookingData.notes.trim(),
      status: 'Pending'
    };

    const user = this.currentUser;
    if (!user) {
      this.bookingError = 'User login required. Please login first.';
      return;
    }

    this.isBooking = true;

    try {
      const orderResponse = await firstValueFrom(this.paymentService.createOrder({
        amount: Math.round(this.totalAmount * 100),
        currency: 'INR',
        receipt: `rcpt_${Date.now()}`,
        booking: payload,
        user
      }));

      if (!orderResponse?.success || !orderResponse.order?.id || !orderResponse.keyId) {
        throw new Error('Unable to initialize payment. Please try again.');
      }

      const checkoutResult = await this.paymentService.openCheckout({
        key: orderResponse.keyId,
        orderId: orderResponse.order.id,
        amount: orderResponse.order.amount,
        currency: orderResponse.order.currency,
        name: 'TravelHub Tourism',
        description: `${payload.destinationName} - ${payload.packageName}`,
        prefill: {
          name: payload.fullName,
          email: payload.email,
          contact: payload.phone
        },
        notes: {
          destination: payload.destinationName,
          package: payload.packageName,
          travelDate: payload.travelDate,
          people: String(payload.people)
        }
      });

      if (checkoutResult.status !== 'success') {
        this.bookingError = checkoutResult.message;
        return;
      }

      const verificationResponse = await firstValueFrom(this.paymentService.verifyPayment({
        ...checkoutResult.payload,
        booking: payload,
        user
      }));

      if (!verificationResponse.success) {
        this.bookingError = verificationResponse.message || 'Payment verification failed.';
        return;
      }

      const confirmedBooking: BookingRequest = verificationResponse.confirmedBooking || {
        ...payload,
        userId: user.uid,
        status: 'Confirmed',
        paymentId: checkoutResult.payload.razorpay_payment_id,
        paymentOrderId: checkoutResult.payload.razorpay_order_id,
        confirmedAt: new Date().toISOString()
      };

      await this.bookingService.cacheConfirmedBooking(confirmedBooking, user.uid);

      this.bookingSuccess = 'Payment successful! Your booking is confirmed. Redirecting to profile...';
      window.scrollTo({ top: 0, behavior: 'smooth' });

      setTimeout(() => {
        this.router.navigate(['/profile']);
      }, 1200);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Payment failed due to a network or service issue.';
      this.bookingError = message;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      this.isBooking = false;
    }
  }

  // Booking saved via Firestore in service

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
