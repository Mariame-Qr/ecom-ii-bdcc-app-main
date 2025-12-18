import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Bill } from '../models/bill';

@Injectable({
  providedIn: 'root'
})
export class BillingService {
  private apiUrl = 'http://localhost:8080/billing-service/bills'; // Via Gateway

  constructor(private http: HttpClient) { }

  getBills(): Observable<Bill[]> {
    return this.http.get<Bill[]>(this.apiUrl);
  }

  createBill(bill: any): Observable<Bill> {
    return this.http.post<Bill>(this.apiUrl, bill);
  }

  getBillById(id: number): Observable<Bill> {
    return this.http.get<Bill>(`${this.apiUrl}/${id}`);
  }

  getBillsByCustomerId(customerId: number): Observable<Bill[]> {
    return this.http.get<Bill[]>(`${this.apiUrl}/search/byCustomerId?customerId=${customerId}`);
  }
}
