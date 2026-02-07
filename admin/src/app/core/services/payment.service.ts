import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Payment } from '../models/security.model';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  constructor(private apiService: ApiService) {}

  getPayments(): Observable<Payment[]> {
    return this.apiService.get<Payment[]>('/payments/admin');
  }
}
