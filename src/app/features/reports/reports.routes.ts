import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./presentation/pages/report-list/report-list.component').then(m => m.ReportListComponent) },
  { path: 'create', loadComponent: () => import('./presentation/pages/report-form/report-form.component').then(m => m.ReportFormComponent) },
  { path: 'edit/:id', loadComponent: () => import('./presentation/pages/report-form/report-form.component').then(m => m.ReportFormComponent) }
];