import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BillsComponent } from './components/bills/bills.component';
import { ProductsComponent } from './components/products/products.component';

const routes: Routes = [
  { path: 'bills', component: BillsComponent },
  { path: 'products', component: ProductsComponent },
  { path: '', redirectTo: '/bills', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

