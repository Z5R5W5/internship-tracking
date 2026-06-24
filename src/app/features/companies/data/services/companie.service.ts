import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CompanyRepository } from '../../domain/interfaces/companie.repository';
import { CreateCompanyCommand, UpdateCompanyCommand, CompanyResponse } from '../../domain/models/companie.models';
import { environment } from '../../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CompanyService implements CompanyRepository {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/Companies`;

  getAll(): Observable<CompanyResponse[]> { return this.http.get<CompanyResponse[]>(this.apiUrl); }
  getById(id: number): Observable<CompanyResponse> { return this.http.get<CompanyResponse>(`${this.apiUrl}/${id}`); }
  create(command: CreateCompanyCommand): Observable<void> { return this.http.post<void>(this.apiUrl, command); }
  update(id: number, command: UpdateCompanyCommand): Observable<void> { return this.http.put<void>(`${this.apiUrl}/${id}`, command); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`); }
}