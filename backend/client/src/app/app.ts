import { Component, inject, OnInit, signal } from '@angular/core';
import { Header } from './layout/header/header';
import { HttpClient } from '@angular/common/http';

@Component({
  imports: [Header],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private baseUrl = 'https://localhost:5001/api';
  protected readonly title = signal('Skinet');
  private http = inject(HttpClient);
  protected products = signal<any>([]);

  ngOnInit() {
    this.http.get<any>(`${this.baseUrl}/products`).subscribe({
      next: (response) => {
        this.products.set(response.data);
      },
      error: (error) => {
        console.error('Error fetching products:', error);
      },
      complete: () => console.log('Product fetch complete.')
    });
  }
}
