import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IUserRepository } from '../../domain/repositories/user.repository';
import { User, CreateUser, UpdateUser, UserSearchParams } from '../../domain/entities/user.entity';
import { PaginatedResponse } from '../../domain/common/paginated-response';
import { HttpClientService } from '../http/http-client.service';
import { isGoRestProvider } from '../config/api.config';

@Injectable({
  providedIn: 'root'
})
export class UserRepositoryImpl implements IUserRepository {
  private readonly endpoint = isGoRestProvider() ? 'users' : 'api/users';

  constructor(private httpClient: HttpClientService) {}

  getAll(params?: UserSearchParams): Observable<PaginatedResponse<User>> {
    return this.httpClient.getPaginated<User>(this.endpoint, params);
  }

  getById(id: number): Observable<User> {
    return this.httpClient.get<User>(`${this.endpoint}/${id}`);
  }

  create(user: CreateUser): Observable<User> {
    return this.httpClient.post<User>(this.endpoint, user);
  }

  update(id: number, user: UpdateUser): Observable<User> {
    return this.httpClient.put<User>(`${this.endpoint}/${id}`, user);
  }

  delete(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.endpoint}/${id}`);
  }

  search(query: string, params?: UserSearchParams): Observable<PaginatedResponse<User>> {
    const searchParams: UserSearchParams = { ...params };
    
    if (query.includes('@')) {
      searchParams.email = query;
    } else {
      searchParams.name = query;
    }
    
    return this.getAll(searchParams);
  }

  searchByName(name: string, params?: Omit<UserSearchParams, 'name'>): Observable<PaginatedResponse<User>> {
    return this.getAll({ ...params, name });
  }

  searchByEmail(email: string, params?: Omit<UserSearchParams, 'email'>): Observable<PaginatedResponse<User>> {
    return this.getAll({ ...params, email });
  }

  getByStatus(status: 'active' | 'inactive', params?: Omit<UserSearchParams, 'status'>): Observable<PaginatedResponse<User>> {
    return this.getAll({ ...params, status });
  }

  getByGender(gender: 'male' | 'female', params?: Omit<UserSearchParams, 'gender'>): Observable<PaginatedResponse<User>> {
    return this.getAll({ ...params, gender });
  }
}

