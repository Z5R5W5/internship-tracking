import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'auth',
    loadComponent: () => import('./layouts/auth-layout/auth-layout.component').then(m => m.AuthLayoutComponent),
    children: [
      {
        path: '',
        loadChildren: () => import('./features/account/account.routes').then(m => m.routes)
      }
    ]
  },
  {
    path: '',
    loadComponent: () => import('./layouts/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('./features/dashboard/dashboard.routes').then(m => m.routes)
      },
      {
        path: 'students',
        loadChildren: () => import('./features/students/students.routes').then(m => m.routes)
      },
      {
        path: 'companies',
        loadChildren: () => import('./features/companies/companies.routes').then(m => m.routes)
      },
      {
        path: 'offers',
        loadChildren: () => import('./features/offers/offers.routes').then(m => m.routes)
      },
      {
        path: 'applications',
        loadChildren: () => import('./features/applications/applications.routes').then(m => m.routes)
      },
      {
        path: 'supervisors',
        loadChildren: () => import('./features/supervisors/supervisors.routes').then(m => m.routes)
      },
      {
        path: 'evaluations',
        loadChildren: () => import('./features/evaluations/evaluations.routes').then(m => m.routes)
      },
      {
        path: 'reports',
        loadChildren: () => import('./features/reports/reports.routes').then(m => m.routes)
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
