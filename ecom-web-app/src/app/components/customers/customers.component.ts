import { Component, OnInit } from '@angular/core';
import { CustomerService } from '../../services/customer.service';
import { Customer } from '../../models/customer';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customers',
  standalone: false,
  templateUrl: './customers.component.html',
  styleUrls: ['./customers.component.css']
})
export class CustomersComponent implements OnInit {
  customers: Customer[] = [];

  constructor(private customerService: CustomerService, private router: Router) { }

  ngOnInit(): void {
    this.customerService.getCustomers().subscribe({
      next: (data) => {
        // Spring Data REST retourne souvent _embedded.customers
        this.customers = data._embedded ? data._embedded.customers : data;
      },
      error: (err) => console.error(err)
    });
  }

  getBills(customer: Customer) {
    this.router.navigate(['/bills'], { queryParams: { customerId: customer.id } });
  }
}

