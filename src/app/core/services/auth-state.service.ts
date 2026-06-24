import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export interface UserPayload {
  role: 'Admin' | 'Student' | 'Supervisor' | 'Company';
  displayName: string;
  email: string;
  id?: string;
  userName?: string;
  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class AuthStateService {
  private readonly TOKEN_KEY = 'token';
  private http = inject(HttpClient);
  
  // Signal to hold the current user payload
  readonly currentUser = signal<UserPayload | null>(null);

  constructor() {
    // Delay loadToken to next tick to avoid circular HTTP injection issues on startup
    setTimeout(() => this.loadToken());
  }

  loadToken() {
    const token = localStorage.getItem(this.TOKEN_KEY);
    if (token) {
      this.decodeAndSetUser(token);
      this.fetchCurrentUser();
    } else {
      this.currentUser.set(null);
    }
  }

  setToken(token: string) {
    localStorage.setItem(this.TOKEN_KEY, token);
    this.decodeAndSetUser(token);
    this.fetchCurrentUser();
  }

  clearToken() {
    localStorage.removeItem(this.TOKEN_KEY);
    this.currentUser.set(null);
  }

  get role(): string | null {
    return this.currentUser()?.role || null;
  }

  private fetchCurrentUser() {
    if (!localStorage.getItem(this.TOKEN_KEY)) return;
    
    this.http.get<any>(`${environment.apiUrl}/Account/current-user`).subscribe({
      next: (user) => {
        const current = this.currentUser();
        if (current) {
          this.currentUser.set({
            ...current,
            id: user.id || current.id,
            displayName: user.displayName || current.displayName,
            email: user.email || current.email,
            userName: user.userName || current.userName
          });
        }
      },
      error: (e) => console.error('Failed to fetch user profile', e)
    });
  }

  private decodeAndSetUser(token: string) {
    try {
      // Decode JWT Payload (middle part)
      const payloadBase64 = token.split('.')[1];
      if (!payloadBase64) throw new Error('Invalid token');
      
      const payloadStr = decodeURIComponent(escape(atob(payloadBase64)));
      const payload = JSON.parse(payloadStr);
      
      const role = payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || payload.role || 'Student';
      
      this.currentUser.set({
        ...payload,
        role: role,
        displayName: payload.name || payload.displayName || 'User',
        email: payload.email || ''
      });
    } catch (e) {
      console.error('Failed to decode token', e);
      this.currentUser.set(null);
    }
  }
}
