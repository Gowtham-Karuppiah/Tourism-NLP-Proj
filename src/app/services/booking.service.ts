import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { environment } from '../../environments/environment';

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
  status?: 'Pending' | 'Confirmed' | 'Failed';
  paymentId?: string;
  paymentOrderId?: string;
  confirmedAt?: string;
}

export interface BookingResponse {
  success: boolean;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private readonly storageKey = 'bookings';
  private db = this.createDb();

  private createDb() {
    const firebaseEnabled = Boolean(
      environment.firebase.apiKey &&
      environment.firebase.authDomain &&
      environment.firebase.projectId &&
      environment.firebase.appId
    );

    if (!firebaseEnabled) {
      return null;
    }

    const app = getApps().length ? getApp() : initializeApp(environment.firebase);
    return getFirestore(app);
  }

  private readLocalBookings(): BookingRequest[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private writeLocalBookings(bookings: BookingRequest[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(bookings));
  }

  async cacheConfirmedBooking(booking: BookingRequest, userId: string): Promise<void> {
    booking.userId = userId;
    booking.status = booking.status || 'Confirmed';
    booking.confirmedAt = booking.confirmedAt || new Date().toISOString();

    if (!this.db) {
      const localBookings = this.readLocalBookings();
      const existingIndex = localBookings.findIndex((b) =>
        Boolean(booking.paymentId) && Boolean(b.paymentId) && b.paymentId === booking.paymentId
      );

      if (existingIndex >= 0) {
        localBookings[existingIndex] = booking;
      } else {
        localBookings.unshift(booking);
      }

      this.writeLocalBookings(localBookings);
      return;
    }

    await addDoc(collection(this.db, 'bookings'), booking);
  }

  bookTour(booking: BookingRequest, userId: string): Observable<BookingResponse> {
    booking.userId = userId;

    if (!this.db) {
      const localBookings = this.readLocalBookings();
      localBookings.push(booking);
      this.writeLocalBookings(localBookings);

      return from(Promise.resolve({
        success: true,
        message: `Booking saved locally for ${booking.fullName}.`
      }));
    }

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
      if (!this.db) {
        return this.readLocalBookings()
          .filter((b) => b.userId === userId)
          .sort((a, b) => {
            const aTs = new Date(a.confirmedAt || a.travelDate).getTime();
            const bTs = new Date(b.confirmedAt || b.travelDate).getTime();
            return bTs - aTs;
          });
      }

      const q = query(collection(this.db, 'bookings'), where('userId', '==', userId));
      const querySnapshot = await getDocs(q);
      const userBookings: BookingRequest[] = [];
      querySnapshot.forEach((doc) => {
        userBookings.push(doc.data() as BookingRequest);
      });
      return userBookings.sort((a, b) => {
        const aTs = new Date(a.confirmedAt || a.travelDate).getTime();
        const bTs = new Date(b.confirmedAt || b.travelDate).getTime();
        return bTs - aTs;
      });
    } catch (error) {
      console.error('Error fetching bookings:', error);
      return [];
    }
  }
}

