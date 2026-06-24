import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./presentation/pages/companie-list/companie-list.component').then(m => m.CompanyListComponent) },
  { path: 'create', loadComponent: () => import('./presentation/pages/companie-form/companie-form.component').then(m => m.CompanyFormComponent) },
  { path: 'edit/:id', loadComponent: () => import('./presentation/pages/companie-form/companie-form.component').then(m => m.CompanyFormComponent) }
];