import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { loadStripe } from '@stripe/stripe-js';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PaymentsService {
  private base = `${environment.apiUrl}/payments`;

  constructor(private http: HttpClient) {}

  async checkout(courseId: string): Promise<void> {
    const stripe = await loadStripe(environment.stripePublicKey);
    this.http.post<{ sessionId: string; url: string }>(`${this.base}/checkout/${courseId}`, {}).subscribe(res => {
      window.location.href = res.url;
    });
  }

  verifySession(sessionId: string) {
    return this.http.get<{ status: string; courseId: string }>(`${this.base}/verify/${sessionId}`);
  }

  getOrders() {
    return this.http.get<{ items: any[] }>(`${this.base}/orders`);
  }
}
