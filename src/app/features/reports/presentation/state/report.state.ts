import { Injectable, signal, inject } from '@angular/core';
import { ReportResponse } from '../../domain/models/report.models';
import { ReportService } from '../../data/services/report.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class ReportState {
  private service = inject(ReportService);
  private snackBar = inject(MatSnackBar);
  
  private readonly itemsSignal = signal<ReportResponse[]>([]);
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