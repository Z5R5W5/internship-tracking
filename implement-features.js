const fs = require('fs');
const path = require('path');

const features = [
  {
    name: 'companies',
    endpoint: 'Companies',
    modelName: 'Company',
    sing: 'companie',
    createCmd: 'CreateCompanyCommand',
    updateCmd: 'UpdateCompanyCommand',
    response: 'CompanyResponse',
    fields: [
      { name: 'name', type: 'string', required: true },
      { name: 'contactEmail', type: 'string', required: true, email: true },
      { name: 'address', type: 'string', required: false }
    ],
    listColumns: ['id', 'name', 'contactEmail', 'address', 'actions'],
    listDisplay: [
      { key: 'name', label: 'Name' },
      { key: 'contactEmail', label: 'Email' },
      { key: 'address', label: 'Address' }
    ]
  },
  {
    name: 'offers',
    endpoint: 'InternshipOffers',
    modelName: 'Offer',
    createCmd: 'CreateInternshipOfferCommand',
    updateCmd: 'UpdateInternshipCommand',
    response: 'InternshipResponse',
    fields: [
      { name: 'title', type: 'string', required: true },
      { name: 'description', type: 'string', required: false },
      { name: 'startDate', type: 'string', isDate: true, required: true },
      { name: 'endDate', type: 'string', isDate: true, required: true },
      { name: 'location', type: 'string', required: false },
      { name: 'requiredStudentsCount', type: 'number', required: true },
      { name: 'companyId', type: 'number', required: true },
      { name: 'isActive', type: 'boolean', required: false, forUpdate: true }
    ],
    listColumns: ['id', 'title', 'companyName', 'startDate', 'endDate', 'isActive', 'actions'],
    listDisplay: [
      { key: 'title', label: 'Title' },
      { key: 'companyName', label: 'Company' },
      { key: 'startDate', label: 'Start Date', isDate: true },
      { key: 'endDate', label: 'End Date', isDate: true },
      { key: 'isActive', label: 'Active', isBool: true }
    ]
  },
  {
    name: 'applications',
    endpoint: 'Applications',
    modelName: 'Application',
    createCmd: 'CraetaAppliactionCommand',
    updateCmd: 'UpdateApplicationCommand',
    response: 'ApplicationResponse',
    fields: [
      { name: 'applicationDate', type: 'string', isDate: true, required: true },
      { name: 'status', type: 'string', required: false },
      { name: 'studentId', type: 'number', required: true },
      { name: 'internshipOfferId', type: 'number', required: true }
    ],
    listColumns: ['id', 'studentName', 'internshipOfferTitle', 'status', 'applicationDate', 'actions'],
    listDisplay: [
      { key: 'studentName', label: 'Student' },
      { key: 'internshipOfferTitle', label: 'Offer Title' },
      { key: 'status', label: 'Status' },
      { key: 'applicationDate', label: 'Date', isDate: true }
    ]
  },
  {
    name: 'supervisors',
    endpoint: 'Supervisors',
    modelName: 'Supervisor',
    createCmd: 'CreateSupervisorCommand',
    updateCmd: 'UpdateSupervisorCommand',
    response: 'SupervisorResponse',
    fields: [
      { name: 'fullName', type: 'string', required: true },
      { name: 'email', type: 'string', required: true, email: true },
      { name: 'role', type: 'string', required: false },
      { name: 'internshipOfferId', type: 'number', required: true }
    ],
    listColumns: ['id', 'fullName', 'email', 'role', 'actions'],
    listDisplay: [
      { key: 'fullName', label: 'Name' },
      { key: 'email', label: 'Email' },
      { key: 'role', label: 'Role' }
    ]
  },
  {
    name: 'evaluations',
    endpoint: 'Evaluations',
    modelName: 'Evaluation',
    createCmd: 'CreateEvaluationCommand',
    updateCmd: 'UpdateEvaluationCommand',
    response: 'EvaluationResponse',
    fields: [
      { name: 'score', type: 'number', required: true },
      { name: 'comments', type: 'string', required: false },
      { name: 'evaluationDate', type: 'string', isDate: true, required: true },
      { name: 'supervisorId', type: 'number', required: true },
      { name: 'internshipOfferId', type: 'number', required: true }
    ],
    listColumns: ['id', 'supervisorName', 'internshipOfferTitle', 'score', 'evaluationDate', 'actions'],
    listDisplay: [
      { key: 'supervisorName', label: 'Supervisor' },
      { key: 'internshipOfferTitle', label: 'Offer' },
      { key: 'score', label: 'Score' },
      { key: 'evaluationDate', label: 'Date', isDate: true }
    ]
  },
  {
    name: 'reports',
    endpoint: 'Reports',
    modelName: 'Report',
    createCmd: 'CreateReportCommand',
    updateCmd: 'UpdateReportCommand',
    response: 'ReportResponse',
    fields: [
      { name: 'title', type: 'string', required: true },
      { name: 'content', type: 'string', required: false },
      { name: 'submissionDate', type: 'string', isDate: true, required: true },
      { name: 'reportType', type: 'string', required: false },
      { name: 'studentId', type: 'number', required: true }
    ],
    listColumns: ['id', 'title', 'studrntName', 'reportType', 'submissionDate', 'actions'],
    listDisplay: [
      { key: 'title', label: 'Title' },
      { key: 'studrntName', label: 'Student' },
      { key: 'reportType', label: 'Type' },
      { key: 'submissionDate', label: 'Date', isDate: true }
    ]
  }
];

features.forEach(f => {
  const basePath = path.join(__dirname, 'src', 'app', 'features', f.name);
  const sing = f.sing || f.modelName.toLowerCase();
  const singCap = f.modelName;

  // 1. Models
  const createProps = f.fields.filter(x => !x.forUpdate).map(x => `  ${x.name}?: ${x.type} | null;`).join('\n');
  const updateProps = f.fields.map(x => `  ${x.name}?: ${x.type} | null;`).join('\n');
  
  let responseProps = f.fields.filter(x => !x.forUpdate).map(x => `  ${x.name}?: ${x.type} | null;`).join('\n');
  f.listDisplay.forEach(x => {
    if (!f.fields.some(field => field.name === x.key)) {
      responseProps += `\n  ${x.key}?: string | null;`;
    }
  });

  fs.writeFileSync(path.join(basePath, 'domain', 'models', `${sing}.models.ts`), `
export interface ${f.createCmd} {
${createProps}
}

export interface ${f.updateCmd} {
  id: number;
${updateProps}
}

export interface ${f.response} {
  id: number;
${responseProps}
}
  `.trim());

  // 2. Repository Interface
  fs.writeFileSync(path.join(basePath, 'domain', 'interfaces', `${sing}.repository.ts`), `
import { Observable } from 'rxjs';
import { ${f.createCmd}, ${f.updateCmd}, ${f.response} } from '../models/${sing}.models';

export abstract class ${singCap}Repository {
  abstract getAll(): Observable<${f.response}[]>;
  abstract getById(id: number): Observable<${f.response}>;
  abstract create(command: ${f.createCmd}): Observable<void>;
  abstract update(id: number, command: ${f.updateCmd}): Observable<void>;
  abstract delete(id: number): Observable<void>;
}
  `.trim());

  // 3. Service
  fs.writeFileSync(path.join(basePath, 'data', 'services', `${sing}.service.ts`), `
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ${singCap}Repository } from '../../domain/interfaces/${sing}.repository';
import { ${f.createCmd}, ${f.updateCmd}, ${f.response} } from '../../domain/models/${sing}.models';
import { environment } from '../../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ${singCap}Service implements ${singCap}Repository {
  private http = inject(HttpClient);
  private apiUrl = \`\${environment.apiUrl}/${f.endpoint}\`;

  getAll(): Observable<${f.response}[]> { return this.http.get<${f.response}[]>(this.apiUrl); }
  getById(id: number): Observable<${f.response}> { return this.http.get<${f.response}>(\`\${this.apiUrl}/\${id}\`); }
  create(command: ${f.createCmd}): Observable<void> { return this.http.post<void>(this.apiUrl, command); }
  update(id: number, command: ${f.updateCmd}): Observable<void> { return this.http.put<void>(\`\${this.apiUrl}/\${id}\`, command); }
  delete(id: number): Observable<void> { return this.http.delete<void>(\`\${this.apiUrl}/\${id}\`); }
}
  `.trim());

  // 4. State
  fs.writeFileSync(path.join(basePath, 'presentation', 'state', `${sing}.state.ts`), `
import { Injectable, signal, inject } from '@angular/core';
import { ${f.response} } from '../../domain/models/${sing}.models';
import { ${singCap}Service } from '../../data/services/${sing}.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class ${singCap}State {
  private service = inject(${singCap}Service);
  private snackBar = inject(MatSnackBar);
  
  private readonly itemsSignal = signal<${f.response}[]>([]);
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
  `.trim());

  // 5. List Component
  const listColumnsDef = f.listDisplay.map(col => `
          <ng-container matColumnDef="${col.key}">
            <th mat-header-cell *matHeaderCellDef> ${col.label} </th>
            <td mat-cell *matCellDef="let element"> ${
              col.isDate ? `{{element.${col.key} | date}}` : 
              col.isBool ? `{{element.${col.key} ? 'Yes' : 'No'}}` : 
              `{{element.${col.key}}}`
            } </td>
          </ng-container>`).join('\n');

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
      <h2>${f.name.toUpperCase()}</h2>
      <button mat-raised-button color="primary" routerLink="create">Add New</button>
    </div>
    <mat-card>
      <mat-card-content>
        <table mat-table [dataSource]="state.items()" class="mat-elevation-z8">
          <ng-container matColumnDef="id">
            <th mat-header-cell *matHeaderCellDef> ID </th>
            <td mat-cell *matCellDef="let element"> {{element.id}} </td>
          </ng-container>
${listColumnsDef}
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
  \`,
  styles: [\`
    .header-actions { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
    table { width: 100%; }
    .empty-state { text-align: center; padding: 20px; color: #666; }
  \`]
})
export class ${singCap}ListComponent implements OnInit {
  state = inject(${singCap}State);
  displayedColumns: string[] = ${JSON.stringify(f.listColumns)};
  
  ngOnInit() { this.state.loadAll(); }
  
  deleteItem(id: number) {
    if (confirm('Are you sure you want to delete this item?')) {
      this.state.deleteItem(id);
    }
  }
}
  `.trim());

  // 6. Form Component
  const formControls = f.fields.map(x => {
    let validators = [];
    if (x.required) validators.push('Validators.required');
    if (x.email) validators.push('Validators.email');
    const valStr = validators.length > 0 ? `[${validators.join(', ')}]` : '';
    return `    ${x.name}: [null as any, ${valStr}],`;
  }).join('\n');

  const formFieldsHtml = f.fields.map(x => {
    if (x.isDate) {
      return `
          <mat-form-field appearance="outline" fullWidth>
            <mat-label>${x.name}</mat-label>
            <input matInput [matDatepicker]="picker_${x.name}" formControlName="${x.name}">
            <mat-datepicker-toggle matIconSuffix [for]="picker_${x.name}"></mat-datepicker-toggle>
            <mat-datepicker #picker_${x.name}></mat-datepicker>
          </mat-form-field>`;
    } else if (x.type === 'number') {
      return `
          <mat-form-field appearance="outline" fullWidth>
            <mat-label>${x.name}</mat-label>
            <input matInput type="number" formControlName="${x.name}">
          </mat-form-field>`;
    } else if (x.type === 'boolean') {
      return `
          <mat-form-field appearance="outline" fullWidth>
            <mat-label>${x.name} (true/false)</mat-label>
            <input matInput formControlName="${x.name}">
          </mat-form-field>`;
    } else {
      return `
          <mat-form-field appearance="outline" fullWidth>
            <mat-label>${x.name}</mat-label>
            <input matInput formControlName="${x.name}">
          </mat-form-field>`;
    }
  }).join('\n');

  fs.writeFileSync(path.join(basePath, 'presentation', 'pages', `${sing}-form`, `${sing}-form.component.ts`), `
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MaterialModules } from '../../../../../shared/material';
import { ${singCap}Service } from '../../../data/services/${sing}.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-${sing}-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, ...MaterialModules],
  template: \`
    <mat-card>
      <mat-card-header><mat-card-title>{{ isEditMode ? 'Edit' : 'Create' }} ${singCap}</mat-card-title></mat-card-header>
      <mat-card-content>
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="form-container">
${formFieldsHtml}
          <div class="actions">
            <button mat-button routerLink="/${f.name}" type="button">Cancel</button>
            <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">Save</button>
          </div>
        </form>
      </mat-card-content>
    </mat-card>
  \`,
  styles: [\`
    .form-container { display: flex; flex-direction: column; margin-top: 20px; }
    mat-form-field { width: 100%; margin-bottom: 10px; }
    .actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px; }
  \`]
})
export class ${singCap}FormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(${singCap}Service);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  isEditMode = false;
  itemId: number | null = null;

  form = this.fb.group({
${formControls}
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
            this.router.navigate(['/${f.name}']);
          }
        });
      } else {
        this.service.create(command).subscribe({
          next: () => {
            this.snackBar.open('Item created', 'Close', { duration: 3000 });
            this.router.navigate(['/${f.name}']);
          }
        });
      }
    }
  }
}
  `.trim());
});

console.log('Implementation complete.');
