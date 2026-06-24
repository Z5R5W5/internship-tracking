import { Observable } from 'rxjs';
import { CreateReportCommand, UpdateReportCommand, ReportResponse } from '../models/report.models';

export abstract class ReportRepository {
  abstract getAll(): Observable<ReportResponse[]>;
  abstract getById(id: number): Observable<ReportResponse>;
  abstract create(command: CreateReportCommand): Observable<void>;
  abstract update(id: number, command: UpdateReportCommand): Observable<void>;
  abstract delete(id: number): Observable<void>;
}