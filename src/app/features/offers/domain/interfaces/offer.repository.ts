import { Observable } from 'rxjs';
import { CreateInternshipOfferCommand, UpdateInternshipCommand, InternshipResponse } from '../models/offer.models';

export abstract class OfferRepository {
  abstract getAll(): Observable<InternshipResponse[]>;
  abstract getById(id: number): Observable<InternshipResponse>;
  abstract create(command: CreateInternshipOfferCommand): Observable<void>;
  abstract update(id: number, command: UpdateInternshipCommand): Observable<void>;
  abstract delete(id: number): Observable<void>;
}