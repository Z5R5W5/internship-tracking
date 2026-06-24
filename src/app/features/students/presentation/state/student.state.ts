import { Injectable, signal, computed, inject } from '@angular/core';
import { StudentResponse } from '../../domain/models/student.models';
import { StudentService } from '../../data/services/student.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class StudentState {
  private studentService = inject(StudentService);
  private snackBar = inject(MatSnackBar);

  private readonly studentsSignal = signal<StudentResponse[]>([]);
  readonly students = this.studentsSignal.asReadonly();

  loadStudents() {
    this.studentService.getStudents().subscribe({
      next: (data) => this.studentsSignal.set(data),
      error: () => this.snackBar.open('Failed to load students', 'Close', { duration: 3000 })
    });
  }

  deleteStudent(id: number) {
    this.studentService.deleteStudent(id).subscribe({
      next: () => {
        this.studentsSignal.update(students => students.filter(s => s.id !== id));
        this.snackBar.open('Student deleted successfully', 'Close', { duration: 3000 });
      },
      error: () => this.snackBar.open('Failed to delete student', 'Close', { duration: 3000 })
    });
  }
}
