import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-vendor-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vendor-profile.html',
  styleUrls: ['./vendor-profile.scss']
})
export class VendorProfileComponent implements OnInit {
  vendorData: any = {};
  isLoading = true;
  errorMessage = '';

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.loadVendorProfile();
  }

  loadVendorProfile() {
    const vendorId = this.authService.getVendorId();
    
    if (!vendorId) {
      this.errorMessage = 'Vendor ID not found. Please login again.';
      this.isLoading = false;
      return;
    }

    this.authService.getVendorProfile(vendorId).subscribe({
      next: (response) => {
        console.log('Profile response:', response);
        
        const profileData = response.Envelope?.Body?.ZFM_VENDOR_PROFILE_SVResponse?.ES_VENDOR_PROFILE;
        
        if (profileData) {
          this.vendorData = {
            vendorId: profileData.LIFNR || vendorId,
            companyName: profileData.NAME1 || 'N/A',
            contactPerson: 'N/A', // Not provided in backend response
            email: 'N/A', // Not provided in backend response
            phone: 'N/A', // Not provided in backend response
            address: {
              street: profileData.STRAS || 'N/A',
              city: profileData.ORT01 || 'N/A',
              state: 'N/A', // Not provided in backend response
              zipCode: 'N/A', // Not provided in backend response
              country: this.getCountryName(profileData.LAND1) || 'N/A'
            },
            businessDetails: {
              taxId: 'N/A', // Not provided in backend response
              registrationNumber: 'N/A', // Not provided in backend response
              businessType: 'N/A', // Not provided in backend response
              establishedYear: 'N/A', // Not provided in backend response
              website: 'N/A' // Not provided in backend response
            },
            bankDetails: {
              bankName: 'N/A', // Not provided in backend response
              accountNumber: 'N/A', // Not provided in backend response
              routingNumber: 'N/A', // Not provided in backend response
              swiftCode: 'N/A' // Not provided in backend response
            },
            certifications: [], // Not provided in backend response
            status: 'Active', // Assuming active if profile is retrieved
            registrationDate: 'N/A' // Not provided in backend response
          };
        } else {
          this.errorMessage = 'Unable to load profile data.';
        }
        
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Profile error:', error);
        this.errorMessage = 'Unable to load profile. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  getCountryName(countryCode: string): string {
    const countryCodes: { [key: string]: string } = {
      'IN': 'India',
      'US': 'United States',
      'GB': 'United Kingdom',
      'DE': 'Germany',
      'FR': 'France',
      'JP': 'Japan',
      'CN': 'China'
    };
    return countryCodes[countryCode] || countryCode;
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }

  editProfile() {
    // Navigate to edit profile page (to be implemented)
    console.log('Edit profile functionality to be implemented');
  }
}
