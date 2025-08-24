import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { DashboardComponent } from './dashboard/dashboard';
import { VendorProfileComponent } from './vendor-profile/vendor-profile';
import { SubPageComponent } from './sub-page/sub-page';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'vendor-profile', component: VendorProfileComponent, canActivate: [AuthGuard] },
  { path: 'rfq', component: SubPageComponent, canActivate: [AuthGuard] },
  { path: 'purchase-order', component: SubPageComponent, canActivate: [AuthGuard] },
  { path: 'goods-receipt', component: SubPageComponent, canActivate: [AuthGuard] },
  { path: 'invoice-details', component: SubPageComponent, canActivate: [AuthGuard] },
  { path: 'payments', component: SubPageComponent, canActivate: [AuthGuard] },
  { path: 'credit-debit-memo', component: SubPageComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '/login' }
];
