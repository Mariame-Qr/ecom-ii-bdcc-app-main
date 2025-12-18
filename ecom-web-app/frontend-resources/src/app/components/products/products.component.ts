import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/bill';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  products: any[] = []; // Using any because of HATEOAS structure usually wrapping content

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (data) => {
        // Adapt based on Spring Data REST response structure (usually _embedded.products)
        this.products = data._embedded ? data._embedded.products : data;
      },
      error: (err) => {
        console.error("Erreur chargement produits", err);
      }
    });
  }

  applyPromotion(product: any, promoValue: string) {
    const promo = parseFloat(promoValue);
    // Extract ID from HATEOAS link or id field
    const id = product.id;

    this.productService.setPromotion(id, promo).subscribe({
      next: (res) => {
        alert('Promotion appliquée !');
        this.loadProducts();
      },
      error: (err) => {
        console.error("Erreur promotion", err);
      }
    });
  }
}

