import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SupervisorRepository } from '../../domain/interfaces/supervisor.repository';
import { CreateSupervisorCommand, UpdateSupervisorCommand, SupervisorResponse } from '../../domain/models/supervisor.models';
import { environment } from '../../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SupervisorService implements SupervisorRepository {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/Supervisors`;

  getAll(): Observable<SupervisorResponse[]> { return this.http.get<SupervisorResponse[]>(this.apiUrl); }
  getById(id: number): Observable<SupervisorResponse> { return this.http.get<SupervisorResponse>(`${this.apiUrl}/${id}`); }
  create(command: CreateSupervisorCommand): Observable<void> { return this.http.post<void>(this.apiUrl, command); }
  update(id: number, command: UpdateSupervisorCommand): Observable<void> { return this.http.put<void>(`${this.apiUrl}/${id}`, command); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`); }
}