import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./presentation/pages/supervisor-list/supervisor-list.component').then(m => m.SupervisorListComponent) },
  { path: 'create', loadComponent: () => import('./presentation/pages/supervisor-form/supervisor-form.component').then(m => m.SupervisorFormComponent) },
  { path: 'edit/:id', loadComponent: () => import('./presentation/pages/supervisor-form/supervisor-form.component').then(m => m.SupervisorFormComponent) }
];