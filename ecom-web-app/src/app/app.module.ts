import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BillsComponent } from './components/bills/bills.component';
import { ProductsComponent } from './components/products/products.component';

import { CustomersComponent } from './components/customers/customers.component';
import { BillDetailsComponent } from './components/bill-details/bill-details.component';

@NgModule({
  declarations: [
    AppComponent,
    BillsComponent,
    ProductsComponent,
    CustomersComponent,
    BillDetailsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

