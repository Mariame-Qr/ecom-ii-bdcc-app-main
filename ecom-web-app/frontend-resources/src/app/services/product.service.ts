import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/bill';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:8888/INVENTORY-SERVICE/products'; // Via Gateway

  constructor(private http: HttpClient) { }

  getProducts(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  setPromotion(productId: string, promotion: number): Observable<Product> {
    return this.http.post<Product>(`${this.apiUrl}/${productId}/promotion?promotion=${promotion}`, {});
  }
}

