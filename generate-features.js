const fs = require('fs');
const path = require('path');

const features = ['companies', 'offers', 'applications', 'supervisors', 'evaluations', 'reports'];

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const singular = (s) => s.endsWith('s') ? s.slice(0, -1) : s;

features.forEach(feature => {
  const featureName = capitalize(feature);
  const sing = singular(feature);
  const singCap = capitalize(sing);
  
  const basePath = path.join(__dirname, 'src', 'app', 'features', feature);
  
  // Create directories
  fs.mkdirSync(path.join(basePath, 'domain', 'models'), { recursive: true });
  fs.mkdirSync(path.join(basePath, 'domain', 'interfaces'), { recursive: true });
  fs.mkdirSync(path.join(basePath, 'data', 'services'), { recursive: true });
  fs.mkdirSync(path.join(basePath, 'presentation', 'state'), { recursive: true });
  fs.mkdirSync(path.join(basePath, 'presentation', 'pages', `${sing}-list`), { recursive: true });
  fs.mkdirSync(path.join(basePath, 'presentation', 'pages', `${sing}-form`), { recursive: true });

  // Models
  fs.writeFileSync(path.join(basePath, 'domain', 'models', `${sing}.models.ts`), `
export interface Create${singCap}Command { id?: number; }
export interface Update${singCap}Command { id: number; }
export interface ${singCap}Response { id: number; }
  `.trim());

  // Repository Interface
  fs.writeFileSync(path.join(basePath, 'domain', 'interfaces', `${sing}.repository.ts`), `
import { Observable } from 'rxjs';
import { Create${singCap}Command, Update${singCap}Command, ${singCap}Response } from '../models/${sing}.models';

export abstract class ${singCap}Repository {
  abstract getAll(): Observable<${singCap}Response[]>;
  abstract getById(id: number): Observable<${singCap}Response>;
  abstract create(command: Create${singCap}Command): Observable<void>;
  abstract update(id: number, command: Update${singCap}Command): Observable<void>;
  abstract delete(id: number): Observable<void>;
}
  `.trim());

  // Service
  fs.writeFileSync(path.join(basePath, 'data', 'services', `${sing}.service.ts`), `
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ${singCap}Repository } from '../../domain/interfaces/${sing}.repository';
import { Create${singCap}Command, Update${singCap}Command, ${singCap}Response } from '../../domain/models/${sing}.models';
import { environment } from '../../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ${singCap}Service implements ${singCap}Repository {
  private http = inject(HttpClient);
  private apiUrl = \`\${environment.apiUrl}/${featureName}\`;

  getAll(): Observable<${singCap}Response[]> { return this.http.get<${singCap}Response[]>(this.apiUrl); }
  getById(id: number): Observable<${singCap}Response> { return this.http.get<${singCap}Response>(\`\${this.apiUrl}/\${id}\`); }
  create(command: Create${singCap}Command): Observable<void> { return this.http.post<void>(this.apiUrl, command); }
  update(id: number, command: Update${singCap}Command): Observable<void> { return this.http.put<void>(\`\${this.apiUrl}/\${id}\`, command); }
  delete(id: number): Observable<void> { return this.http.delete<void>(\`\${this.apiUrl}/\${id}\`); }
}
  `.trim());

  // State
  fs.writeFileSync(path.join(basePath, 'presentation', 'state', `${sing}.state.ts`), `
import { Injectable, signal, inject } from '@angular/core';
import { ${singCap}Response } from '../../domain/models/${sing}.models';
import { ${singCap}Service } from '../../data/services/${sing}.service';

@Injectable({ providedIn: 'root' })
export class ${singCap}State {
  private service = inject(${singCap}Service);
  private readonly itemsSignal = signal<${singCap}Response[]>([]);
  readonly items = this.itemsSignal.asReadonly();

  loadAll() {
    this.service.getAll().subscribe(data => this.itemsSignal.set(data));
  }
}
  `.trim());

  // List Component
  fs.writeFileSync(path.join(basePath, 'presentation', 'pages', `${sing}-list`, `${sing}-list.component.ts`), `
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MaterialModules } from '../../../../../shared/material';
import { ${singCap}State } from '../../state/${sing}.state';

@Component({
  selector: 'app-${sing}-list',
  standalone: true,
  imports: [CommonModule, RouterModule, ...MaterialModules],
  template: \`
    <div class="header-actions">
      <h2>${featureName}</h2>
      <button mat-raised-button color="primary" routerLink="create">Add</button>
    </div>
    <mat-card>
      <mat-card-content>
        <table mat-table [dataSource]="state.items()" class="mat-elevation-z8">
          <ng-container matColumnDef="id">
            <th mat-header-cell *matHeaderCellDef> ID </th>
            <td mat-cell *matCellDef="let element"> {{element.id}} </td>
          </ng-container>
          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef> Actions </th>
            <td mat-cell *matCellDef="let element">
              <button mat-icon-button color="primary" [routerLink]="['edit', element.id]"><mat-icon>edit</mat-icon></button>
            </td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>
      </mat-card-content>
    </mat-card>
  \`
})
export class ${singCap}ListComponent implements OnInit {
  state = inject(${singCap}State);
  displayedColumns: string[] = ['id', 'actions'];
  ngOnInit() { this.state.loadAll(); }
}
  `.trim());

  // Form Component
  fs.writeFileSync(path.join(basePath, 'presentation', 'pages', `${sing}-form`, `${sing}-form.component.ts`), `
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MaterialModules } from '../../../../../shared/material';

@Component({
  selector: 'app-${sing}-form',
  standalone: true,
  imports: [CommonModule, RouterModule, ...MaterialModules],
  template: \`
    <mat-card>
      <mat-card-header><mat-card-title>${singCap} Form</mat-card-title></mat-card-header>
      <mat-card-content>
        <p>Form content goes here.</p>
        <button mat-button routerLink="/${feature}">Back</button>
      </mat-card-content>
    </mat-card>
  \`
})
export class ${singCap}FormComponent {}
  `.trim());

  // Routes
  fs.writeFileSync(path.join(basePath, `${feature}.routes.ts`), `
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./presentation/pages/${sing}-list/${sing}-list.component').then(m => m.${singCap}ListComponent) },
  { path: 'create', loadComponent: () => import('./presentation/pages/${sing}-form/${sing}-form.component').then(m => m.${singCap}FormComponent) },
  { path: 'edit/:id', loadComponent: () => import('./presentation/pages/${sing}-form/${sing}-form.component').then(m => m.${singCap}FormComponent) }
];
  `.trim());
});

console.log('Feature generation complete.');
