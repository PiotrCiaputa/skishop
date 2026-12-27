import { httpResource } from '@angular/common/http';
import { Service, signal } from '@angular/core';
import { Pagination } from '../shared/pagination.model';
import { Product } from './products.model';
import { environment } from '../environments/environment';

@Service()
export class ShopService {
  private baseUrl = environment.baseUrl;
  selectedBrands = signal<string[]>([]);
  selectedTypes = signal<string[]>([]);

  readonly productsResource = 
    httpResource<Pagination<Product>>(() => `${this.baseUrl}/products?pageSize=20`);
  
  readonly brandsResource = 
    httpResource<string[]>(() => `${this.baseUrl}/products/brands`);
  
  readonly typesResource = 
    httpResource<string[]>(() => `${this.baseUrl}/products/types`);
}
