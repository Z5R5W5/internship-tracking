import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MaterialModules } from '../../../../../shared/material';
import { StudentState } from '../../state/student.state';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterModule, ...MaterialModules],
  template: `
    <div class="header-actions">
      <h2>Students</h2>
      <button mat-raised-button color="primary" routerLink="create">Add Student</button>
    </div>

    <mat-card>
      <mat-card-content>
        <table mat-table [dataSource]="studentState.students()" class="mat-elevation-z8">
          <ng-container matColumnDef="id">
            <th mat-header-cell *matHeaderCellDef> ID </th>
            <td mat-cell *matCellDef="let element"> {{element.id}} </td>
          </ng-container>

          <ng-container matColumnDef="name">
            <th mat-header-cell *matHeaderCellDef> Name </th>
            <td mat-cell *matCellDef="let element"> {{element.firstName}} {{element.lastName}} </td>
          </ng-container>

          <ng-container matColumnDef="email">
            <th mat-header-cell *matHeaderCellDef> Email </th>
            <td mat-cell *matCellDef="let element"> {{element.email}} </td>
          </ng-container>

          <ng-container matColumnDef="major">
            <th mat-header-cell *matHeaderCellDef> Major </th>
            <td mat-cell *matCellDef="let element"> {{element.major}} </td>
          </ng-container>

          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef> Actions </th>
            <td mat-cell *matCellDef="let element">
              <button mat-icon-button color="primary" [routerLink]="['edit', element.id]">
                <mat-icon>edit</mat-icon>
              </button>
              <button mat-icon-button color="warn" (click)="deleteStudent(element.id)">
                <mat-icon>delete</mat-icon>
              </button>
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>
        
        <p *ngIf="studentState.students().length === 0" class="empty-state">No students found.</p>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .header-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }
    table { width: 100%; }
    .empty-state { text-align: center; padding: 20px; color: #666; }
  `]
})
export class StudentListComponent implements OnInit {
  studentState = inject(StudentState);
  displayedColumns: string[] = ['id', 'name', 'email', 'major', 'actions'];

  ngOnInit() {
    this.studentState.loadStudents();
  }

  deleteStudent(id: number) {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentState.deleteStudent(id);
    }
  }
}
