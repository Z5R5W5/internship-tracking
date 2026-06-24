import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MaterialModules } from '../../../../../shared/material';
import { ApplicationService } from '../../../data/services/application.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-application-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, ...MaterialModules],
  template: `
    <mat-card>
      <mat-card-header><mat-card-title>{{ isEditMode ? 'Edit' : 'Create' }} Application</mat-card-title></mat-card-header>
      <mat-card-content>
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="form-container">

          <mat-form-field appearance="outline" fullWidth>
            <mat-label>applicationDate</mat-label>
            <input matInput [matDatepicker]="picker_applicationDate" formControlName="applicationDate">
            <mat-datepicker-toggle matIconSuffix [for]="picker_applicationDate"></mat-datepicker-toggle>
            <mat-datepicker #picker_applicationDate></mat-datepicker>
          </mat-form-field>

          <mat-form-field appearance="outline" fullWidth>
            <mat-label>status</mat-label>
            <input matInput formControlName="status">
          </mat-form-field>

          <mat-form-field appearance="outline" fullWidth>
            <mat-label>studentId</mat-label>
            <input matInput type="number" formControlName="studentId">
          </mat-form-field>

          <mat-form-field appearance="outline" fullWidth>
            <mat-label>internshipOfferId</mat-label>
            <input matInput type="number" formControlName="internshipOfferId">
          </mat-form-field>
          <div class="actions">
            <button mat-button routerLink="/applications" type="button">Cancel</button>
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
export class ApplicationFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(ApplicationService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  isEditMode = false;
  itemId: number | null = null;

  form = this.fb.group({
    applicationDate: [null as any, [Validators.required]],
    status: [null as any, ],
    studentId: [null as any, [Validators.required]],
    internshipOfferId: [null as any, [Validators.required]],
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
            this.router.navigate(['/applications']);
          }
        });
      } else {
        this.service.create(command).subscribe({
          next: () => {
            this.snackBar.open('Item created', 'Close', { duration: 3000 });
            this.router.navigate(['/applications']);
          }
        });
      }
    }
  }
}