import { Observable } from 'rxjs';
import { LoginCredentials, AuthResponse, AuthUser } from '../entities/auth.entity';

export interface IAuthRepository {
  login(credentials: LoginCredentials): Observable<AuthResponse>;
  logout(): Observable<void>;
  refreshToken(token: string): Observable<AuthResponse>;
  getCurrentUser(): Observable<AuthUser>;
  validateToken(token: string): Observable<boolean>;
}

