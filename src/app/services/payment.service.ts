import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { BookingRequest } from './booking.service';
import { UserAccount } from './auth.service';

interface RazorpayPaymentSuccessPayload {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayPaymentFailurePayload {
  code?: string;
  description?: string;
  source?: string;
  step?: string;
  reason?: string;
  metadata?: {
    order_id?: string;
    payment_id?: string;
  };
}

interface RazorpayCheckoutOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  notes: Record<string, string>;
  theme: {
    color: string;
  };
  modal: {
    ondismiss: () => void;
  };
  handler: (response: RazorpayPaymentSuccessPayload) => void;
}

interface RazorpayCheckoutInstance {
  open(): void;
  on(eventName: 'payment.failed', handler: (response: { error: RazorpayPaymentFailurePayload }) => void): void;
}

interface RazorpayConstructor {
  new (options: RazorpayCheckoutOptions): RazorpayCheckoutInstance;
}

interface RazorpayWindow extends Window {
  Razorpay?: RazorpayConstructor;
}

export interface CreateOrderRequest {
  amount: number;
  currency: string;
  receipt: string;
  booking: BookingRequest;
  user: UserAccount;
}

export interface CreateOrderResponse {
  success: boolean;
  order: {
    id: string;
    amount: number;
    currency: string;
    receipt: string;
  };
  keyId: string;
}

export interface VerifyPaymentRequest extends RazorpayPaymentSuccessPayload {
  booking: BookingRequest;
  user: UserAccount;
}

export interface VerifyPaymentResponse {
  success: boolean;
  message: string;
  confirmedBooking?: BookingRequest;
}

export type CheckoutResult =
  | { status: 'success'; payload: RazorpayPaymentSuccessPayload }
  | { status: 'failed'; message: string }
  | { status: 'dismissed'; message: string };

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private readonly apiBase = environment.paymentApiUrl;
  private readonly fallbackApiBases = ['http://localhost:5001', 'http://127.0.0.1:5001', 'http://localhost:5000'];
  private scriptLoadingPromise: Promise<void> | null = null;

  constructor(private http: HttpClient) {}

  createOrder(payload: CreateOrderRequest): Observable<CreateOrderResponse> {
    return new Observable<CreateOrderResponse>((subscriber) => {
      this.postWithFallback<CreateOrderResponse>('/create-order', payload)
        .then((response) => {
          subscriber.next(response);
          subscriber.complete();
        })
        .catch((error: unknown) => {
          subscriber.error(error);
        });
    });
  }

  verifyPayment(payload: VerifyPaymentRequest): Observable<VerifyPaymentResponse> {
    return new Observable<VerifyPaymentResponse>((subscriber) => {
      this.postWithFallback<VerifyPaymentResponse>('/verify-payment', payload)
        .then((response) => {
          subscriber.next(response);
          subscriber.complete();
        })
        .catch((error: unknown) => {
          subscriber.error(error);
        });
    });
  }

  private async postWithFallback<T>(path: string, payload: unknown): Promise<T> {
    const bases = this.getCandidateApiBases();
    let lastError: unknown;

    for (const base of bases) {
      try {
        return await firstValueFrom(this.http.post<T>(`${base}${path}`, payload));
      } catch (error) {
        if (error instanceof HttpErrorResponse && error.status !== 0) {
          throw new Error(this.getBackendErrorMessage(error));
        }

        lastError = error;
      }
    }

    if (lastError instanceof HttpErrorResponse && lastError.status === 0) {
      throw new Error('Payment backend is unreachable. Start backend with "npm run server:start" and ensure it is running on port 5001.');
    }

    if (lastError instanceof Error) {
      throw lastError;
    }

    throw new Error('Payment service is currently unavailable. Please try again in a moment.');
  }

  private getBackendErrorMessage(error: HttpErrorResponse): string {
    const backendMessage = error.error?.message;
    if (typeof backendMessage === 'string' && backendMessage.trim()) {
      return backendMessage;
    }

    if (error.status && error.statusText) {
      return `Payment request failed (${error.status} ${error.statusText}).`;
    }

    return 'Payment request failed. Please try again.';
  }

  private getCandidateApiBases(): string[] {
    const bases = [this.apiBase, ...this.fallbackApiBases].filter(Boolean);
    return Array.from(new Set(bases));
  }

  async openCheckout(options: {
    key: string;
    orderId: string;
    amount: number;
    currency: string;
    name: string;
    description: string;
    prefill: {
      name: string;
      email: string;
      contact: string;
    };
    notes: Record<string, string>;
  }): Promise<CheckoutResult> {
    await this.loadCheckoutScript();

    const razorpayCtor = (window as RazorpayWindow).Razorpay;
    if (!razorpayCtor) {
      return { status: 'failed', message: 'Unable to load payment gateway.' };
    }

    return new Promise<CheckoutResult>((resolve) => {
      const checkout = new razorpayCtor({
        key: options.key,
        order_id: options.orderId,
        amount: options.amount,
        currency: options.currency,
        name: options.name,
        description: options.description,
        prefill: options.prefill,
        notes: options.notes,
        theme: { color: '#2563eb' },
        modal: {
          ondismiss: () => resolve({ status: 'dismissed', message: 'Payment cancelled by user.' })
        },
        handler: (response) => resolve({ status: 'success', payload: response })
      });

      checkout.on('payment.failed', (response) => {
        const errorDescription = response?.error?.description || 'Payment failed. Please try again.';
        resolve({ status: 'failed', message: errorDescription });
      });

      checkout.open();
    });
  }

  private loadCheckoutScript(): Promise<void> {
    if ((window as RazorpayWindow).Razorpay) {
      return Promise.resolve();
    }

    if (this.scriptLoadingPromise) {
      return this.scriptLoadingPromise;
    }

    this.scriptLoadingPromise = new Promise<void>((resolve, reject) => {
      const existing = document.getElementById('razorpay-checkout-script') as HTMLScriptElement | null;
      if (existing) {
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error('Failed to load Razorpay checkout script.')), { once: true });
        return;
      }

      const script = document.createElement('script');
      script.id = 'razorpay-checkout-script';
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Razorpay checkout script.'));
      document.body.appendChild(script);
    });

    return this.scriptLoadingPromise;
  }
}
