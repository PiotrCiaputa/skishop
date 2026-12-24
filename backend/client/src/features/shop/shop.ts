import { Component, inject } from '@angular/core';
import { ShopService } from '../../core/shop.service';
import { ProductItem } from './product-item/product-item';

@Component({
  imports: [ProductItem],
  selector: 'app-shop',
  styleUrl: './shop.css',
  templateUrl: './shop.html',
})
export class Shop {
  protected shopService = inject(ShopService);
}
