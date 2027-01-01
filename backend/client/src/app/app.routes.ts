import { Routes } from '@angular/router';
import { Home } from '../features/home/home';
import { Shop } from '../features/shop/shop';
import { ProductDetails } from '../features/shop/product-details/product-details';
import { TestErrors } from '../features/test-errors/test-errors';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'shop', component: Shop},
    {path: 'shop/:id', component: ProductDetails},
    {path: 'test-errors', component: TestErrors},
    {path: '**', redirectTo: '', pathMatch: 'full'}
];
