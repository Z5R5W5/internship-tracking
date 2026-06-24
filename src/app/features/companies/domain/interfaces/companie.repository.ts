import { Observable } from 'rxjs';
import { CreateCompanyCommand, UpdateCompanyCommand, CompanyResponse } from '../models/companie.models';

export abstract class CompanyRepository {
  abstract getAll(): Observable<CompanyResponse[]>;
  abstract getById(id: number): Observable<CompanyResponse>;
  abstract create(command: CreateCompanyCommand): Observable<void>;
  abstract update(id: number, command: UpdateCompanyCommand): Observable<void>;
  abstract delete(id: number): Observable<void>;
}