import { Observable } from 'rxjs';
import { LoginCommand, RegisterCommand, UserResponseDto } from '../models/auth.models';

export abstract class AuthRepository {
  abstract login(command: LoginCommand): Observable<any>;
  abstract register(command: RegisterCommand): Observable<void>;
  abstract getCurrentUser(): Observable<UserResponseDto>;
}
