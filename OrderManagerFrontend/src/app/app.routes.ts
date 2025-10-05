import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { CustomerComponent } from './customermgmt/customermgmt.component';
import { OrderComponent } from './ordermgmt/ordermgmt.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'customer', component: CustomerComponent },
  { path: 'customermgmt', redirectTo: 'customer', pathMatch: 'full' },
  { path: 'order', component: OrderComponent },
  { path: 'ordermgmt', redirectTo: 'order', pathMatch: 'full' },
  
];
