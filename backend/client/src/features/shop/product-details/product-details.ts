import { Component, input } from '@angular/core';
import { environment } from '../../../environments/environment';
import { httpResource } from '@angular/common/http';
import { Product } from '../../../core/products.model';

@Component({
  imports: [],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  private baseUrl = environment.baseUrl;
  id = input<string>();

  productResource = httpResource<Product>(() => this.id() 
    ? `${this.baseUrl}/products/${this.id()}` : undefined)
}
