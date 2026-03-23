import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';
import { getApp } from 'firebase/app';
import { getFirestore, collection, addDoc, query, where, getDocs } from 'firebase/firestore';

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
  userId?: string;
}

export interface BookingResponse {
  success: boolean;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private db = getFirestore(getApp());

  bookTour(booking: BookingRequest, userId: string): Observable<BookingResponse> {
    booking.userId = userId;
    const promise = addDoc(collection(this.db, 'bookings'), booking)
      .then(() => ({
        success: true,
        message: `Booking confirmed for ${booking.fullName}! We will contact you shortly.`
      }))
      .catch((error) => ({
        success: false,
        message: 'Failed to save booking: ' + error.message
      }));
    return from(promise);
  }

  async getUserBookings(userId: string): Promise<BookingRequest[]> {
    try {
      const q = query(collection(this.db, 'bookings'), where('userId', '==', userId));
      const querySnapshot = await getDocs(q);
      const userBookings: BookingRequest[] = [];
      querySnapshot.forEach((doc) => {
        userBookings.push(doc.data() as BookingRequest);
      });
      return userBookings;
    } catch (error) {
      console.error('Error fetching bookings:', error);
      return [];
    }
  }
}

