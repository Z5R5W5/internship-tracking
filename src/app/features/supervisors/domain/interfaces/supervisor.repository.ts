import { Observable } from 'rxjs';
import { CreateSupervisorCommand, UpdateSupervisorCommand, SupervisorResponse } from '../models/supervisor.models';

export abstract class SupervisorRepository {
  abstract getAll(): Observable<SupervisorResponse[]>;
  abstract getById(id: number): Observable<SupervisorResponse>;
  abstract create(command: CreateSupervisorCommand): Observable<void>;
  abstract update(id: number, command: UpdateSupervisorCommand): Observable<void>;
  abstract delete(id: number): Observable<void>;
}