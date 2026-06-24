import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./presentation/pages/student-list/student-list.component').then(m => m.StudentListComponent)
  },
  {
    path: 'create',
    loadComponent: () => import('./presentation/pages/student-form/student-form.component').then(m => m.StudentFormComponent)
  },
  {
    path: 'edit/:id',
    loadComponent: () => import('./presentation/pages/student-form/student-form.component').then(m => m.StudentFormComponent)
  }
];
