import { Injectable, signal, inject } from '@angular/core';
import { CompanyResponse } from '../../domain/models/companie.models';
import { CompanyService } from '../../data/services/companie.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class CompanyState {
  private service = inject(CompanyService);
  private snackBar = inject(MatSnackBar);
  
  private readonly itemsSignal = signal<CompanyResponse[]>([]);
  readonly items = this.itemsSignal.asReadonly();

  loadAll() {
    this.service.getAll().subscribe({
      next: data => this.itemsSignal.set(data),
      error: () => this.snackBar.open('Failed to load items', 'Close', { duration: 3000 })
    });
  }

  deleteItem(id: number) {
    this.service.delete(id).subscribe({
      next: () => {
        this.itemsSignal.update(items => items.filter(x => x.id !== id));
        this.snackBar.open('Item deleted successfully', 'Close', { duration: 3000 });
      },
      error: () => this.snackBar.open('Failed to delete item', 'Close', { duration: 3000 })
    });
  }
}