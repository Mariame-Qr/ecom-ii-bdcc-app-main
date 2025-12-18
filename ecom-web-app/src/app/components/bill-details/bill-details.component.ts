import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BillingService } from '../../services/billing.service';
import { Bill } from '../../models/bill';

@Component({
  selector: 'app-bill-details',
  standalone: false,
  templateUrl: './bill-details.component.html',
  styleUrls: ['./bill-details.component.css']
})
export class BillDetailsComponent implements OnInit {
  bill!: Bill;
  billId!: number;

  constructor(private route: ActivatedRoute, private billingService: BillingService) { }

  ngOnInit(): void {
    this.billId = this.route.snapshot.params['id'];
    this.billingService.getBillById(this.billId).subscribe({
      next: (data) => {
        this.bill = data;
      },
      error: (err) => console.error(err)
    });
  }

  getTotal(): number {
    if (!this.bill || !this.bill.productItems) return 0;
    return this.bill.productItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }
}

