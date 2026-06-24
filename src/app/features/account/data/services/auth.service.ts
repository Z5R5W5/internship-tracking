import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthRepository } from '../../domain/interfaces/auth.repository';
import { LoginCommand, RegisterCommand, UserResponseDto } from '../../domain/models/auth.models';
import { environment } from '../../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService implements AuthRepository {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/Account`;

  login(command: LoginCommand): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, command);
  }

  register(command: RegisterCommand): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/register`, command);
  }

  getCurrentUser(): Observable<UserResponseDto> {
    return this.http.get<UserResponseDto>(`${this.apiUrl}/current-user`);
  }
}
