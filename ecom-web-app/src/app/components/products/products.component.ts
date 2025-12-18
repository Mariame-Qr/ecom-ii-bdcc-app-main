import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/bill';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  products: any[] = [];
  showForm: boolean = false;
  editMode: boolean = false;
  currentProduct: Product = { id: '', name: '', price: 0, quantity: 0, promotion: 0 };

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data._embedded ? data._embedded.products : data;
      },
      error: (err) => {
        console.error("Erreur chargement produits", err);
      }
    });
  }

  initNewProduct() {
    this.currentProduct = { id: '', name: '', price: 0, quantity: 0, promotion: 0 };
    this.editMode = false;
    this.showForm = true;
  }

  editProduct(product: Product) {
    this.currentProduct = { ...product };
    this.editMode = true;
    this.showForm = true;
  }

  deleteProduct(product: Product) {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) {
      this.productService.deleteProduct(product.id).subscribe({
        next: () => {
          this.loadProducts();
        },
        error: (err) => console.error(err)
      });
    }
  }

  saveProduct() {
    if (this.editMode) {
      this.productService.updateProduct(this.currentProduct.id, this.currentProduct).subscribe({
        next: () => {
          this.loadProducts();
          this.showForm = false;
        },
        error: (err) => console.error(err)
      });
    } else {
      // Si l'ID est vide, on peut en générer un ou laisser le backend gérer (si configuré)
      // Ici on suppose que l'utilisateur le saisit ou qu'on le génère
      if (!this.currentProduct.id) {
        this.currentProduct.id = Math.random().toString(36).substr(2, 9);
      }
      this.productService.createProduct(this.currentProduct).subscribe({
        next: () => {
          this.loadProducts();
          this.showForm = false;
        },
        error: (err) => console.error(err)
      });
    }
  }

  cancel() {
    this.showForm = false;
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

