import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EvaluationRepository } from '../../domain/interfaces/evaluation.repository';
import { CreateEvaluationCommand, UpdateEvaluationCommand, EvaluationResponse } from '../../domain/models/evaluation.models';
import { environment } from '../../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class EvaluationService implements EvaluationRepository {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/Evaluations`;

  getAll(): Observable<EvaluationResponse[]> { return this.http.get<EvaluationResponse[]>(this.apiUrl); }
  getById(id: number): Observable<EvaluationResponse> { return this.http.get<EvaluationResponse>(`${this.apiUrl}/${id}`); }
  create(command: CreateEvaluationCommand): Observable<void> { return this.http.post<void>(this.apiUrl, command); }
  update(id: number, command: UpdateEvaluationCommand): Observable<void> { return this.http.put<void>(`${this.apiUrl}/${id}`, command); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`); }
}