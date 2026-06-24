import { Observable } from 'rxjs';
import { CreateEvaluationCommand, UpdateEvaluationCommand, EvaluationResponse } from '../models/evaluation.models';

export abstract class EvaluationRepository {
  abstract getAll(): Observable<EvaluationResponse[]>;
  abstract getById(id: number): Observable<EvaluationResponse>;
  abstract create(command: CreateEvaluationCommand): Observable<void>;
  abstract update(id: number, command: UpdateEvaluationCommand): Observable<void>;
  abstract delete(id: number): Observable<void>;
}