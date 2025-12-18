import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BillsComponent } from './components/bills/bills.component';
import { ProductsComponent } from './components/products/products.component';

import { CustomersComponent } from './components/customers/customers.component';
import { BillDetailsComponent } from './components/bill-details/bill-details.component';

const routes: Routes = [
  { path: 'bills', component: BillsComponent },
  { path: 'bill-details/:id', component: BillDetailsComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'customers', component: CustomersComponent },
  { path: '', redirectTo: '/products', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

