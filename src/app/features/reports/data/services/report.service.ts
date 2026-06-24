import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ReportRepository } from '../../domain/interfaces/report.repository';
import { CreateReportCommand, UpdateReportCommand, ReportResponse } from '../../domain/models/report.models';
import { environment } from '../../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ReportService implements ReportRepository {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/Reports`;

  getAll(): Observable<ReportResponse[]> { return this.http.get<ReportResponse[]>(this.apiUrl); }
  getById(id: number): Observable<ReportResponse> { return this.http.get<ReportResponse>(`${this.apiUrl}/${id}`); }
  create(command: CreateReportCommand): Observable<void> { return this.http.post<void>(this.apiUrl, command); }
  update(id: number, command: UpdateReportCommand): Observable<void> { return this.http.put<void>(`${this.apiUrl}/${id}`, command); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`); }
}