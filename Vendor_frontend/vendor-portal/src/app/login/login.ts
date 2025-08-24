import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {
  vendorId: string = '';
  password: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  onLogin() {
    if (!this.vendorId || !this.password) {
      this.errorMessage = 'Please enter both Vendor ID and Password';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.vendorId, this.password).subscribe({
      next: (response) => {
        console.log('Login response:', response);
        
        // Check if login was successful based on the response structure
        const loginResponse = response.Envelope?.Body?.ZFM_VENDOR_LOGIN_SVResponse;
        
        if (loginResponse && loginResponse.EV_STATUS === 'S') {
          // Login successful
          this.authService.setLoginData(this.vendorId);
          this.router.navigate(['/dashboard']);
        } else {
          // Login failed
          this.errorMessage = loginResponse?.EV_MESSAGE || 'Login failed. Please try again.';
        }
        
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Login error:', error);
        this.errorMessage = 'Unable to connect to server. Please try again later.';
        this.isLoading = false;
      }
    });
  }
}
