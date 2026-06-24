import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StudentRepository } from '../../domain/interfaces/student.repository';
import { CreateStudentCommand, StudentResponse, UpdateStudentCommand } from '../../domain/models/student.models';
import { environment } from '../../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class StudentService implements StudentRepository {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/Students`;

  getStudents(): Observable<StudentResponse[]> {
    return this.http.get<StudentResponse[]>(this.apiUrl);
  }

  getStudentById(id: number): Observable<StudentResponse> {
    return this.http.get<StudentResponse>(`${this.apiUrl}/${id}`);
  }

  createStudent(command: CreateStudentCommand): Observable<void> {
    return this.http.post<void>(this.apiUrl, command);
  }

  updateStudent(id: number, command: UpdateStudentCommand): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, command);
  }

  deleteStudent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
