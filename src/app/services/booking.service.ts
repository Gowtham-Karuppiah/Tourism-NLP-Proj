import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface BookingRequest {
  destinationId: number;
  destinationName: string;
  packageId: number;
  packageName: string;
  fullName: string;
  email: string;
  phone: string;
  tripType?: string;
  city?: string;
  emergencyContact?: string;
  dietaryReqs?: string;
  travelDate: string;
  people: number;
  hotelOption?: string;
  totalAmount?: number;
  notes?: string;
}

export interface BookingResponse {
  success: boolean;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private bookings: BookingRequest[] = [];

  bookTour(booking: BookingRequest): Observable<BookingResponse> {
    this.bookings.push({ ...booking });
    return of({
      success: true,
      message: `Booking confirmed for ${booking.fullName}! We will contact you shortly.`
    }).pipe(delay(800));
  }

  getBookings(): BookingRequest[] {
    return [...this.bookings];
  }
}
