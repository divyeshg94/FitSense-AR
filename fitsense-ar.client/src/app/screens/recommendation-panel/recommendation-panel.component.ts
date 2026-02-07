import { Component } from '@angular/core';

@Component({
  selector: 'app-recommendation-panel',
  template: `
    <div class="recommendation-panel">
      <h2>Why This Works</h2>
      <div *ngIf="product">
        <p><strong>{{product.name}}</strong> is a great choice because it matches your style and color preferences.</p>
        <h3>Recommended Bundle</h3>
        <ul>
          <li *ngFor="let item of bundle">{{item}}</li>
        </ul>
      </div>
      <div *ngIf="!product">No product selected.</div>
    </div>
  `,
  styles: [`.recommendation-panel { text-align: center; margin-top: 5vh; } ul { list-style: none; padding: 0; }`]
})
export class RecommendationPanelComponent {
  product: any = null;
  bundle: string[] = [];

  ngOnInit() {
    const prod = localStorage.getItem('selectedProduct');
    if (prod) {
      this.product = JSON.parse(prod);
      // Dummy bundle logic
      this.bundle = ['Complementary Item 1', 'Complementary Item 2'];
    }
  }
}
