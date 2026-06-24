import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./presentation/pages/offer-list/offer-list.component').then(m => m.OfferListComponent) },
  { path: 'create', loadComponent: () => import('./presentation/pages/offer-form/offer-form.component').then(m => m.OfferFormComponent) },
  { path: 'edit/:id', loadComponent: () => import('./presentation/pages/offer-form/offer-form.component').then(m => m.OfferFormComponent) }
];