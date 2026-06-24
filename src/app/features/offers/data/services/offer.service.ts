import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OfferRepository } from '../../domain/interfaces/offer.repository';
import { CreateInternshipOfferCommand, UpdateInternshipCommand, InternshipResponse } from '../../domain/models/offer.models';
import { environment } from '../../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class OfferService implements OfferRepository {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/InternshipOffers`;

  getAll(): Observable<InternshipResponse[]> { return this.http.get<InternshipResponse[]>(this.apiUrl); }
  getById(id: number): Observable<InternshipResponse> { return this.http.get<InternshipResponse>(`${this.apiUrl}/${id}`); }
  create(command: CreateInternshipOfferCommand): Observable<void> { return this.http.post<void>(this.apiUrl, command); }
  update(id: number, command: UpdateInternshipCommand): Observable<void> { return this.http.put<void>(`${this.apiUrl}/${id}`, command); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`); }
}