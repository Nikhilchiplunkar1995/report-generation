import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DataService } from '../services/data.service';
import { Product } from '../models/product';
import { Category } from '../models/category';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [CommonModule, RouterLink],
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsComponent {
  private dataService = inject(DataService);

  // Signals
  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  searchQuery = signal<string>('');
  selectedCategory = signal<Category | null>(null);

  // Pagination signals
  currentPage = signal<number>(1);
  pageSize = signal<number>(6);
  totalPages = signal<number>(1);

  constructor() {
    this.loadProducts();
    this.dataService.getCategories().subscribe(categories => {
      this.categories.set(categories);
    });
  }

  // Load products from API with pagination
  loadProducts() {
    const page = this.currentPage();
    const limit = this.pageSize();

    this.dataService.getProducts(page, limit).subscribe(response => {
      this.products.set(response.data);
      this.totalPages.set(response.pagination.totalPages);
    });
  }

  // Search handler (server-side or client-side depending on API)
  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
    this.currentPage.set(1);
    this.loadProducts();
  }

  onSelectCategory(category: Category | null) {
    this.selectedCategory.set(category);
    this.currentPage.set(1);
    this.loadProducts();
  }

  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(p => p + 1);
      this.loadProducts();
    }
  }

  prevPage() {
    if (this.currentPage() > 1) {
      this.currentPage.update(p => p - 1);
      this.loadProducts();
    }
  }
}
