import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BillingService } from '../../services/billing.service';
import { Bill } from '../../models/bill';

@Component({
  selector: 'app-bills',
  standalone: false,
  templateUrl: './bills.component.html',
  styleUrls: ['./bills.component.css']
})
export class BillsComponent implements OnInit {
  bills: Bill[] = [];
  customerId!: number;

  constructor(private billingService: BillingService, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.customerId = params['customerId'];
      this.loadBills();
    });
  }

  loadBills() {
    if (this.customerId) {
      this.billingService.getBillsByCustomerId(this.customerId).subscribe({
        next: (data) => {
          this.bills = data;
        },
        error: (err) => console.error(err)
      });
    } else {
      this.billingService.getBills().subscribe({
        next: (data) => {
          this.bills = data;
        },
        error: (err) => console.error(err)
      });
    }
  }

  viewDetails(bill: Bill) {
    this.router.navigate(['/bill-details', bill.id]);
  }
}

