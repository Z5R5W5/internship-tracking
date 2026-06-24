import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./presentation/pages/application-list/application-list.component').then(m => m.ApplicationListComponent) },
  { path: 'create', loadComponent: () => import('./presentation/pages/application-form/application-form.component').then(m => m.ApplicationFormComponent) },
  { path: 'edit/:id', loadComponent: () => import('./presentation/pages/application-form/application-form.component').then(m => m.ApplicationFormComponent) }
];