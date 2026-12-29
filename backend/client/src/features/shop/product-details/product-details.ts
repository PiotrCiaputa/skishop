import { Component, input } from '@angular/core';
import { environment } from '../../../environments/environment';
import { httpResource } from '@angular/common/http';
import { Product } from '../../../core/products.model';
import { MatIcon } from '@angular/material/icon';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatDivider } from '@angular/material/divider';
import { MatButton } from '@angular/material/button';
import { MatInput } from '@angular/material/input';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [MatIcon, MatFormField, MatLabel, MatDivider, MatButton, MatInput, CurrencyPipe],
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
