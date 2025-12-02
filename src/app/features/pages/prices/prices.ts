import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Product {
  name: string;
  price: number;
  category: string;
  id: number;
}

@Component({
  selector: 'app-prices',
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './prices.html',
  styleUrl: './prices.css',
})
export class Prices {
  products: Product[] = [
    { id: 1, name: 'Pan de Queso', price: 2000, category: 'Panadería' },
    { id: 2, name: 'Pastel de Pollo', price: 4000, category: 'Panadería' },
    { id: 3, name: 'Salchichón', price: 3500, category: 'Panadería' },
    { id: 4, name: 'Arepa de Huevo', price: 5000, category: 'Panadería' },
    { id: 5, name: 'Empanada', price: 2800, category: 'Panadería' },
    { id: 6, name: 'Buñuelo Mozzarella', price: 2000, category: 'Panadería' },
  ];

  newProduct: Product = { id: 0, name: '', price: 0, category: 'Panadería' };
  editingProduct: Product | null = null;

  addProduct() {
    if (this.newProduct.name && this.newProduct.price > 0) {
      const maxId = Math.max(...this.products.map(p => p.id), 0);
      this.products.push({ ...this.newProduct, id: maxId + 1 });
      this.newProduct = { id: 0, name: '', price: 0, category: 'Panadería' };
    }
  }

  editProduct(product: Product) {
    this.editingProduct = { ...product };
  }

  saveProduct() {
    if (this.editingProduct) {
      const index = this.products.findIndex(p => p.id === this.editingProduct!.id);
      if (index !== -1) {
        this.products[index] = { ...this.editingProduct };
      }
      this.editingProduct = null;
    }
  }

  cancelEdit() {
    this.editingProduct = null;
  }

  deleteProduct(id: number) {
    this.products = this.products.filter(p => p.id !== id);
  }
}
