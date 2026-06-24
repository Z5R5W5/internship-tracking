import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MaterialModules } from '../../../../../shared/material';
import { StudentService } from '../../../data/services/student.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, ...MaterialModules],
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>{{ isEditMode ? 'Edit' : 'Create' }} Student</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <form [formGroup]="studentForm" (ngSubmit)="onSubmit()" class="form-container">
          <div class="form-row">
            <mat-form-field appearance="outline">
              <mat-label>First Name</mat-label>
              <input matInput formControlName="firstName">
              <mat-error *ngIf="studentForm.get('firstName')?.hasError('required')">First Name is required</mat-error>
            </mat-form-field>
            
            <mat-form-field appearance="outline">
              <mat-label>Last Name</mat-label>
              <input matInput formControlName="lastName">
              <mat-error *ngIf="studentForm.get('lastName')?.hasError('required')">Last Name is required</mat-error>
            </mat-form-field>
          </div>

          <div class="form-row">
            <mat-form-field appearance="outline">
              <mat-label>Email</mat-label>
              <input matInput formControlName="email" type="email">
              <mat-error *ngIf="studentForm.get('email')?.hasError('required')">Email is required</mat-error>
              <mat-error *ngIf="studentForm.get('email')?.hasError('email')">Invalid email format</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>University ID</mat-label>
              <input matInput formControlName="universityId">
            </mat-form-field>
          </div>

          <mat-form-field appearance="outline" fullWidth>
            <mat-label>Major</mat-label>
            <input matInput formControlName="major">
          </mat-form-field>

          <mat-form-field appearance="outline" fullWidth>
            <mat-label>Accepted Internship ID</mat-label>
            <input matInput type="number" formControlName="acceptedInternshipId">
          </mat-form-field>

          <div class="actions">
            <button mat-button routerLink="/students" type="button">Cancel</button>
            <button mat-raised-button color="primary" type="submit" [disabled]="studentForm.invalid">Save</button>
          </div>
        </form>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .form-container { display: flex; flex-direction: column; margin-top: 20px; }
    .form-row { display: flex; gap: 20px; }
    .form-row > * { flex: 1; }
    mat-form-field { width: 100%; margin-bottom: 10px; }
    .actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px; }
  `]
})
export class StudentFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private studentService = inject(StudentService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  isEditMode = false;
  studentId: number | null = null;

  studentForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    universityId: [''],
    major: [''],
    acceptedInternshipId: [null]
  });

  ngOnInit() {
    this.studentId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.studentId) {
      this.isEditMode = true;
      this.loadStudent(this.studentId);
    }
  }

  loadStudent(id: number) {
    this.studentService.getStudentById(id).subscribe({
      next: (student) => {
        this.studentForm.patchValue(student);
      },
      error: () => this.snackBar.open('Failed to load student', 'Close', { duration: 3000 })
    });
  }

  onSubmit() {
    if (this.studentForm.valid) {
      const command = this.studentForm.getRawValue() as any;
      if (this.isEditMode && this.studentId) {
        this.studentService.updateStudent(this.studentId, { id: this.studentId, ...command }).subscribe({
          next: () => {
            this.snackBar.open('Student updated', 'Close', { duration: 3000 });
            this.router.navigate(['/students']);
          }
        });
      } else {
        this.studentService.createStudent(command).subscribe({
          next: () => {
            this.snackBar.open('Student created', 'Close', { duration: 3000 });
            this.router.navigate(['/students']);
          }
        });
      }
    }
  }
}
