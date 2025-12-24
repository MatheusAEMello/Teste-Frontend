import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { IAuthRepository } from '../../domain/repositories/auth.repository';
import { LoginCredentials, AuthResponse, AuthUser } from '../../domain/entities/auth.entity';
import { HttpClientService } from '../http/http-client.service';
import { isGoRestProvider } from '../config/api.config';

@Injectable({
  providedIn: 'root'
})
export class AuthRepositoryImpl implements IAuthRepository {
  private readonly endpoint = isGoRestProvider() ? 'auth' : 'api/auth';

  constructor(private httpClient: HttpClientService) {}

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    return this.httpClient.post<AuthResponse>(`${this.endpoint}/login`, credentials);
  }

  logout(): Observable<void> {
    return this.httpClient.post<void>(`${this.endpoint}/logout`, {});
  }

  refreshToken(token: string): Observable<AuthResponse> {
    return this.httpClient.post<AuthResponse>(`${this.endpoint}/refresh`, { token });
  }

  getCurrentUser(): Observable<AuthUser> {
    return this.httpClient.get<AuthUser>(`${this.endpoint}/me`);
  }

  validateToken(token: string): Observable<boolean> {
    return this.httpClient.post<boolean>(`${this.endpoint}/validate`, { token });
  }
}

