import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MaterialModules } from '../../../../../shared/material';
import { OfferService } from '../../../data/services/offer.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-offer-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, ...MaterialModules],
  template: `
    <mat-card>
      <mat-card-header><mat-card-title>{{ isEditMode ? 'Edit' : 'Create' }} Offer</mat-card-title></mat-card-header>
      <mat-card-content>
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="form-container">

          <mat-form-field appearance="outline" fullWidth>
            <mat-label>title</mat-label>
            <input matInput formControlName="title">
          </mat-form-field>

          <mat-form-field appearance="outline" fullWidth>
            <mat-label>description</mat-label>
            <input matInput formControlName="description">
          </mat-form-field>

          <mat-form-field appearance="outline" fullWidth>
            <mat-label>startDate</mat-label>
            <input matInput [matDatepicker]="picker_startDate" formControlName="startDate">
            <mat-datepicker-toggle matIconSuffix [for]="picker_startDate"></mat-datepicker-toggle>
            <mat-datepicker #picker_startDate></mat-datepicker>
          </mat-form-field>

          <mat-form-field appearance="outline" fullWidth>
            <mat-label>endDate</mat-label>
            <input matInput [matDatepicker]="picker_endDate" formControlName="endDate">
            <mat-datepicker-toggle matIconSuffix [for]="picker_endDate"></mat-datepicker-toggle>
            <mat-datepicker #picker_endDate></mat-datepicker>
          </mat-form-field>

          <mat-form-field appearance="outline" fullWidth>
            <mat-label>location</mat-label>
            <input matInput formControlName="location">
          </mat-form-field>

          <mat-form-field appearance="outline" fullWidth>
            <mat-label>requiredStudentsCount</mat-label>
            <input matInput type="number" formControlName="requiredStudentsCount">
          </mat-form-field>

          <mat-form-field appearance="outline" fullWidth>
            <mat-label>companyId</mat-label>
            <input matInput type="number" formControlName="companyId">
          </mat-form-field>

          <mat-form-field appearance="outline" fullWidth>
            <mat-label>isActive (true/false)</mat-label>
            <input matInput formControlName="isActive">
          </mat-form-field>
          <div class="actions">
            <button mat-button routerLink="/offers" type="button">Cancel</button>
            <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">Save</button>
          </div>
        </form>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .form-container { display: flex; flex-direction: column; margin-top: 20px; }
    mat-form-field { width: 100%; margin-bottom: 10px; }
    .actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px; }
  `]
})
export class OfferFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(OfferService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  isEditMode = false;
  itemId: number | null = null;

  form = this.fb.group({
    title: [null as any, [Validators.required]],
    description: [null as any, ],
    startDate: [null as any, [Validators.required]],
    endDate: [null as any, [Validators.required]],
    location: [null as any, ],
    requiredStudentsCount: [null as any, [Validators.required]],
    companyId: [null as any, [Validators.required]],
    isActive: [null as any, ],
  });

  ngOnInit() {
    this.itemId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.itemId) {
      this.isEditMode = true;
      this.service.getById(this.itemId).subscribe({
        next: (data) => this.form.patchValue(data as any),
        error: () => this.snackBar.open('Failed to load item', 'Close', { duration: 3000 })
      });
    }
  }

  onSubmit() {
    if (this.form.valid) {
      const command = this.form.value as any;
      
      // Convert boolean string to actual boolean if needed
      if (command.isActive === 'true') command.isActive = true;
      if (command.isActive === 'false') command.isActive = false;

      if (this.isEditMode && this.itemId) {
        this.service.update(this.itemId, { id: this.itemId, ...command }).subscribe({
          next: () => {
            this.snackBar.open('Item updated', 'Close', { duration: 3000 });
            this.router.navigate(['/offers']);
          }
        });
      } else {
        this.service.create(command).subscribe({
          next: () => {
            this.snackBar.open('Item created', 'Close', { duration: 3000 });
            this.router.navigate(['/offers']);
          }
        });
      }
    }
  }
}