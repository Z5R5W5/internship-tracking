import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MaterialModules } from '../../../../../shared/material';
import { ApplicationState } from '../../state/application.state';

@Component({
  selector: 'app-application-list',
  standalone: true,
  imports: [CommonModule, RouterModule, ...MaterialModules],
  template: `
    <div class="header-actions">
      <h2>APPLICATIONS</h2>
      <button mat-raised-button color="primary" routerLink="create">Add New</button>
    </div>
    <mat-card>
      <mat-card-content>
        <table mat-table [dataSource]="state.items()" class="mat-elevation-z8">
          <ng-container matColumnDef="id">
            <th mat-header-cell *matHeaderCellDef> ID </th>
            <td mat-cell *matCellDef="let element"> {{element.id}} </td>
          </ng-container>

          <ng-container matColumnDef="studentName">
            <th mat-header-cell *matHeaderCellDef> Student </th>
            <td mat-cell *matCellDef="let element"> {{element.studentName}} </td>
          </ng-container>

          <ng-container matColumnDef="internshipOfferTitle">
            <th mat-header-cell *matHeaderCellDef> Offer Title </th>
            <td mat-cell *matCellDef="let element"> {{element.internshipOfferTitle}} </td>
          </ng-container>

          <ng-container matColumnDef="status">
            <th mat-header-cell *matHeaderCellDef> Status </th>
            <td mat-cell *matCellDef="let element"> {{element.status}} </td>
          </ng-container>

          <ng-container matColumnDef="applicationDate">
            <th mat-header-cell *matHeaderCellDef> Date </th>
            <td mat-cell *matCellDef="let element"> {{element.applicationDate | date}} </td>
          </ng-container>
          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef> Actions </th>
            <td mat-cell *matCellDef="let element">
              <button mat-icon-button color="primary" [routerLink]="['edit', element.id]"><mat-icon>edit</mat-icon></button>
              <button mat-icon-button color="warn" (click)="deleteItem(element.id)"><mat-icon>delete</mat-icon></button>
            </td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>
        <p *ngIf="state.items().length === 0" class="empty-state">No items found.</p>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .header-actions { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
    table { width: 100%; }
    .empty-state { text-align: center; padding: 20px; color: #666; }
  `]
})
export class ApplicationListComponent implements OnInit {
  state = inject(ApplicationState);
  displayedColumns: string[] = ["id","studentName","internshipOfferTitle","status","applicationDate","actions"];
  
  ngOnInit() { this.state.loadAll(); }
  
  deleteItem(id: number) {
    if (confirm('Are you sure you want to delete this item?')) {
      this.state.deleteItem(id);
    }
  }
}