import { Component } from '@angular/core';

interface Product {
  id: number;
  name: string;
  image: string;
}

@Component({
  selector: 'app-product-grid',
  template: `
    <div class="product-grid">
      <h2>Select a Product</h2>
      <div class="grid">
        <div *ngFor="let product of products" class="product" (click)="selectProduct(product)">
          <img [src]="product.image" [alt]="product.name" />
          <div>{{product.name}}</div>
        </div>
      </div>
    </div>
  `,
  styles: [`.product-grid { text-align: center; } .grid { display: flex; flex-wrap: wrap; justify-content: center; } .product { margin: 1em; cursor: pointer; border: 1px solid #ccc; padding: 1em; border-radius: 8px; width: 120px; } img { width: 100px; height: 100px; object-fit: cover; }`]
})
export class ProductGridComponent {
  products: Product[] = [
    { id: 1, name: 'Red Shirt', image: 'assets/products/red-shirt.jpg' },
    { id: 2, name: 'Blue Jeans', image: 'assets/products/blue-jeans.jpg' },
    { id: 3, name: 'Green Dress', image: 'assets/products/green-dress.jpg' },
    { id: 4, name: 'Black Jacket', image: 'assets/products/black-jacket.jpg' },
    { id: 5, name: 'White Sneakers', image: 'assets/products/white-sneakers.jpg' },
    { id: 6, name: 'Yellow Scarf', image: 'assets/products/yellow-scarf.jpg' },
    { id: 7, name: 'Brown Belt', image: 'assets/products/brown-belt.jpg' },
    { id: 8, name: 'Purple Hat', image: 'assets/products/purple-hat.jpg' },
    { id: 9, name: 'Orange Shorts', image: 'assets/products/orange-shorts.jpg' },
    { id: 10, name: 'Gray Socks', image: 'assets/products/gray-socks.jpg' },
    { id: 11, name: 'Pink Skirt', image: 'assets/products/pink-skirt.jpg' },
    { id: 12, name: 'Navy Blazer', image: 'assets/products/navy-blazer.jpg' }
  ];

  selectProduct(product: Product) {
    // Save selection and navigate
    localStorage.setItem('selectedProduct', JSON.stringify(product));
    window.location.href = '/recommendation';
  }
}
