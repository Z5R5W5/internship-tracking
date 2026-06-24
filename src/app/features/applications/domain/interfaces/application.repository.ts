import { Observable } from 'rxjs';
import { CraetaAppliactionCommand, UpdateApplicationCommand, ApplicationResponse } from '../models/application.models';

export abstract class ApplicationRepository {
  abstract getAll(): Observable<ApplicationResponse[]>;
  abstract getById(id: number): Observable<ApplicationResponse>;
  abstract create(command: CraetaAppliactionCommand): Observable<void>;
  abstract update(id: number, command: UpdateApplicationCommand): Observable<void>;
  abstract delete(id: number): Observable<void>;
}