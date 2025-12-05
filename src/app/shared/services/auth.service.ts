import { Inject, Injectable } from '@angular/core';
import { AUTH_TOKEN } from '../constants/local-storage-keys';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // constructor(@Inject('ls') private storage: Storage) {}

  getAuthToken(): string | null {
    return localStorage.getItem(AUTH_TOKEN);
  }

  setAuthToken(token: string): void {
    localStorage.setItem(AUTH_TOKEN, token);
  }
}