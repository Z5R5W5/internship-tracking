import { Observable } from 'rxjs';
import { CreateStudentCommand, StudentResponse, UpdateStudentCommand } from '../models/student.models';

export abstract class StudentRepository {
  abstract getStudents(): Observable<StudentResponse[]>;
  abstract getStudentById(id: number): Observable<StudentResponse>;
  abstract createStudent(command: CreateStudentCommand): Observable<void>;
  abstract updateStudent(id: number, command: UpdateStudentCommand): Observable<void>;
  abstract deleteStudent(id: number): Observable<void>;
}
