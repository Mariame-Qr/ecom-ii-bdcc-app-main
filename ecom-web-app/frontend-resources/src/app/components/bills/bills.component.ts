import { Component, OnInit } from '@angular/core';
import { BillingService } from '../../services/billing.service';
import { Bill } from '../../models/bill';

@Component({
  selector: 'app-bills',
  templateUrl: './bills.component.html',
  styleUrls: ['./bills.component.css']
})
export class BillsComponent implements OnInit {
  bills: Bill[] = [];

  constructor(private billingService: BillingService) { }

  ngOnInit(): void {
    this.loadBills();
  }

  loadBills() {
    this.billingService.getBills().subscribe({
      next: (data) => {
        this.bills = data;
      },
      error: (err) => {
        console.error("Erreur lors du chargement des factures", err);
      }
    });
  }
}

