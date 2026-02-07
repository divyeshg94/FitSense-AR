import { Component, OnInit } from '@angular/core';
import { ApiService } from './services/api.service';

interface ProductDto {
  id: string;
  name: string;
  category: string;
  styleTag: string;
  colorTone: string;
  arAssetId: string;
}

interface RecommendationResponse {
  bundle: ProductDto[];
  reasons: string[];
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  products: ProductDto[] = [];
  selectedProduct: ProductDto | null = null;
  recommendations: RecommendationResponse | null = null;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.api.get<ProductDto[]>('/products').subscribe(
      (result) => {
        this.products = result;
      },
      (error) => {
        console.error(error);
      }
    );
  }

  selectProduct(product: ProductDto) {
    this.selectedProduct = product;
    this.api.post<RecommendationResponse>('/recommendations', { selectedProductId: product.id }).subscribe(
      (result) => {
        this.recommendations = result;
      },
      (error) => {
        console.error(error);
      }
    );
  }

  title = 'fitsense-ar.client';
}

