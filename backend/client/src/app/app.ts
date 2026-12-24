import { Component, inject, signal } from '@angular/core';
import { Header } from './layout/header/header';
import { ShopService } from '../core/shop.service';

@Component({
  imports: [Header],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Skinet');
  protected shopService = inject(ShopService);
}
