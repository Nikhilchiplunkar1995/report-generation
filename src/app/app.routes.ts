import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
  {
    path: 'register',
    loadComponent: () =>
      import('./auth/register.component').then((m) => m.RegisterComponent),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home').then((m) => m.HomeComponent),
    canActivate: [authGuard],   // ✅ protected
  },
  {
    path: '',
    redirectTo: '/login',       // ✅ default route goes to login
    pathMatch: 'full',
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./products/products').then((m) => m.ProductsComponent),
    canActivate: [authGuard],   // ✅ protect products too if needed
  },
  {
    path: 'products/new',
    loadComponent: () =>
      import('./product-form/product-form').then((m) => m.ProductFormComponent),
    canActivate: [authGuard],
  },
  {
    path: 'products/:id',
    loadComponent: () =>
      import('./product-detail/product-detail').then((m) => m.ProductDetailComponent),
    canActivate: [authGuard],
  },
  {
    path: 'products/:id/edit',
    loadComponent: () =>
      import('./product-form/product-form').then((m) => m.ProductFormComponent),
    canActivate: [authGuard],
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./categories/categories').then((m) => m.CategoriesComponent),
    canActivate: [authGuard],
  },
  {
    path: 'categories/new',
    loadComponent: () =>
      import('./category-form/category-form').then((m) => m.CategoryFormComponent),
    canActivate: [authGuard],
  },
  {
    path: 'categories/:id/edit',
    loadComponent: () =>
      import('./category-form/category-form').then((m) => m.CategoryFormComponent),
    canActivate: [authGuard],
  },
];
