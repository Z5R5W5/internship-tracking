import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApplicationRepository } from '../../domain/interfaces/application.repository';
import { CraetaAppliactionCommand, UpdateApplicationCommand, ApplicationResponse } from '../../domain/models/application.models';
import { environment } from '../../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApplicationService implements ApplicationRepository {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/Applications`;

  getAll(): Observable<ApplicationResponse[]> { return this.http.get<ApplicationResponse[]>(this.apiUrl); }
  getById(id: number): Observable<ApplicationResponse> { return this.http.get<ApplicationResponse>(`${this.apiUrl}/${id}`); }
  create(command: CraetaAppliactionCommand): Observable<void> { return this.http.post<void>(this.apiUrl, command); }
  update(id: number, command: UpdateApplicationCommand): Observable<void> { return this.http.put<void>(`${this.apiUrl}/${id}`, command); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`); }
}