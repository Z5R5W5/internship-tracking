import { Injectable, signal, computed } from '@angular/core';
import { UserResponseDto } from '../../domain/models/auth.models';

@Injectable({
  providedIn: 'root'
})
export class AuthState {
  private readonly userSignal = signal<UserResponseDto | null>(null);
  
  readonly user = this.userSignal.asReadonly();
  readonly isAuthenticated = computed(() => !!this.userSignal());

  setUser(user: UserResponseDto | null) {
    this.userSignal.set(user);
  }
}
