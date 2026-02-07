import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentService } from '../../core/services/payment.service';
import { Payment } from '../../core/models/security.model';

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1>Payments</h1>
          <p>Demo payment records</p>
        </div>
      </div>

      <div *ngIf="loading" class="loading">
        <div class="spinner"></div>
        <p>Loading payments...</p>
      </div>

      <div *ngIf="!loading && payments.length === 0" class="empty-state">
        <h3>No payments found</h3>
        <p>Payments will appear here once created.</p>
      </div>

      <div class="table-wrapper" *ngIf="!loading && payments.length > 0">
        <table class="data-table">
          <thead>
            <tr>
              <th>Reference</th>
              <th>Provider</th>
              <th>Status</th>
              <th>Amount</th>
              <th>Currency</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let payment of payments">
              <td>{{ payment.reference || '-' }}</td>
              <td>{{ payment.provider || '-' }}</td>
              <td>{{ payment.status || '-' }}</td>
              <td>{{ payment.amount || 0 }}</td>
              <td>{{ payment.currency || '-' }}</td>
              <td>{{ payment.createdAt || '-' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class PaymentsComponent implements OnInit {
  payments: Payment[] = [];
  loading = false;

  constructor(private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.loading = true;
    this.paymentService.getPayments().subscribe((data) => {
      this.payments = data;
      this.loading = false;
    });
  }
}
