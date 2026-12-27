import { HttpParams, httpResource } from '@angular/common/http';
import { Service, signal } from '@angular/core';
import { Pagination } from '../shared/pagination.model';
import { Product } from './products.model';
import { environment } from '../environments/environment';

@Service()
export class ShopService {
  private baseUrl = environment.baseUrl;
  selectedBrands = signal<string[]>([]);
  selectedTypes = signal<string[]>([]);
  selectedSort = signal<string>('name');

  readonly productsResource = 
    httpResource<Pagination<Product>>(() => {
      const brands = this.selectedBrands();
      const types = this.selectedTypes();

      let params = new HttpParams();

      if (brands.length > 0) params = params.append('brands', brands.join(','));
      if (types.length > 0) params = params.append('types', types.join(','));
      params = params.append('sort', this.selectedSort());

      params = params.append('pageSize', '20');

      return {
        url: `${this.baseUrl}/products`,
        params
      }
    });
  
  readonly brandsResource = 
    httpResource<string[]>(() => `${this.baseUrl}/products/brands`);
  
  readonly typesResource = 
    httpResource<string[]>(() => `${this.baseUrl}/products/types`);
}
