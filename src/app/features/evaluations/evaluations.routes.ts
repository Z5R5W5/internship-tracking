import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./presentation/pages/evaluation-list/evaluation-list.component').then(m => m.EvaluationListComponent) },
  { path: 'create', loadComponent: () => import('./presentation/pages/evaluation-form/evaluation-form.component').then(m => m.EvaluationFormComponent) },
  { path: 'edit/:id', loadComponent: () => import('./presentation/pages/evaluation-form/evaluation-form.component').then(m => m.EvaluationFormComponent) }
];