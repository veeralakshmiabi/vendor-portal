import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent implements OnInit {
  vendorName = '';

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    const vendorId = this.authService.getVendorId();
    this.vendorName = vendorId ? `Vendor: ${vendorId}` : 'Vendor Portal';
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  navigateToProfile() {
    this.router.navigate(['/vendor-profile']);
  }

  navigateToRFQ() {
    this.router.navigate(['/rfq']);
  }

  navigateToPO() {
    this.router.navigate(['/purchase-order']);
  }

  navigateToGR() {
    this.router.navigate(['/goods-receipt']);
  }

  navigateToInvoice() {
    this.router.navigate(['/invoice-details']);
  }

  navigateToPayments() {
    this.router.navigate(['/payments']);
  }

  navigateToMemo() {
    this.router.navigate(['/credit-debit-memo']);
  }
}
