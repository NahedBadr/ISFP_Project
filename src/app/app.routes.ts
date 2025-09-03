import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./components/register/register.component').then((m) => m.RegisterComponent),
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./components/products/products.component').then((m) => m.ProductsComponent),
  },
  {
    path: 'users',
    loadComponent: () => import('./components/users/users.component').then((m) => m.UsersComponent),
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'searchmovie',
    loadComponent: () =>
      import('./components/searchmovie/searchmovie.component').then((m) => m.SearchMovieComponent),
  },
  {
    path: 'mobile',
    loadComponent: () =>
      import('./components/mobile/mobile.component').then((m) => m.MobileComponent),
  },

  {
    path: 'todo',
    loadComponent: () => import('./components/todo/todo.component').then((m) => m.TodoComponent),
  },
];
