import { Injectable, inject, signal } from '@angular/core';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { AuthRepositoryImpl } from '../../infrastructure/repositories/auth.repository.impl';
import { LoginCredentials, AuthResponse, AuthUser, AuthState } from '../../domain/entities/auth.entity';
import { StorageService } from '../../infrastructure/storage/storage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private authRepository = inject(AuthRepositoryImpl);
  private storageService = inject(StorageService);

  private authStateSubject = new BehaviorSubject<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false
  });

  authState$ = this.authStateSubject.asObservable();
  currentUser = signal<AuthUser | null>(null);

  constructor() {
    this.loadAuthState();
  }

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    return this.authRepository.login(credentials).pipe(
      tap(response => {
        this.setAuthState(response.user, response.token);
      })
    );
  }

  logout(): Observable<void> {
    return this.authRepository.logout().pipe(
      tap(() => {
        this.clearAuthState();
      }),
      catchError(() => {
        this.clearAuthState();
        return of(undefined);
      })
    );
  }

  getCurrentUser(): Observable<AuthUser> {
    return this.authRepository.getCurrentUser().pipe(
      tap(user => {
        const currentState = this.authStateSubject.value;
        this.setAuthState(user, currentState.token);
      })
    );
  }

  refreshToken(): Observable<AuthResponse> {
    const token = this.getToken();
    if (!token) {
      throw new Error('No token available');
    }

    return this.authRepository.refreshToken(token).pipe(
      tap(response => {
        this.setAuthState(response.user, response.token);
      })
    );
  }

  isAuthenticated(): boolean {
    return this.authStateSubject.value.isAuthenticated;
  }

  getToken(): string | null {
    return this.authStateSubject.value.token || this.storageService.get('auth_token');
  }

  hasPermission(permission: string): boolean {
    const user = this.authStateSubject.value.user;
    if (!user) return false;

    return user.permissions?.some(p => p.slug === permission) || false;
  }

  hasRole(role: string): boolean {
    const user = this.authStateSubject.value.user;
    if (!user) return false;

    return user.roles?.some(r => r.slug === role) || false;
  }

  hasAnyPermission(permissions: string[]): boolean {
    return permissions.some(p => this.hasPermission(p));
  }

  hasAnyRole(roles: string[]): boolean {
    return roles.some(r => this.hasRole(r));
  }

  private setAuthState(user: AuthUser, token: string | null): void {
    const state: AuthState = {
      user,
      token,
      isAuthenticated: !!token && !!user
    };

    this.authStateSubject.next(state);
    this.currentUser.set(user);

    if (token) {
      this.storageService.set('auth_token', token);
    }
  }

  private clearAuthState(): void {
    const state: AuthState = {
      user: null,
      token: null,
      isAuthenticated: false
    };

    this.authStateSubject.next(state);
    this.currentUser.set(null);
    this.storageService.remove('auth_token');
  }

  private loadAuthState(): void {
    const token = this.storageService.get('auth_token');
    if (token) {
      this.authRepository.getCurrentUser().subscribe({
        next: (user) => {
          this.setAuthState(user, token);
        },
        error: () => {
          this.clearAuthState();
        }
      });
    }
  }
}

