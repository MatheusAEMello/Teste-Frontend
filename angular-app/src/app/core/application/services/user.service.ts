import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { UserRepositoryImpl } from '../../infrastructure/repositories/user.repository.impl';
import { User, CreateUser, UpdateUser, UserSearchParams } from '../../domain/entities/user.entity';
import { PaginatedResponse } from '../../domain/common/paginated-response';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private userRepository = inject(UserRepositoryImpl);

  getAll(params?: UserSearchParams): Observable<PaginatedResponse<User>> {
    return this.userRepository.getAll(params);
  }

  getById(id: number): Observable<User> {
    return this.userRepository.getById(id);
  }

  create(user: CreateUser): Observable<User> {
    return this.userRepository.create(user);
  }

  update(id: number, user: UpdateUser): Observable<User> {
    return this.userRepository.update(id, user);
  }

  delete(id: number): Observable<void> {
    return this.userRepository.delete(id);
  }

  search(query: string, params?: UserSearchParams): Observable<PaginatedResponse<User>> {
    return this.userRepository.search(query, params);
  }

  searchByName(name: string, params?: Omit<UserSearchParams, 'name'>): Observable<PaginatedResponse<User>> {
    return this.userRepository.searchByName(name, params);
  }

  searchByEmail(email: string, params?: Omit<UserSearchParams, 'email'>): Observable<PaginatedResponse<User>> {
    return this.userRepository.searchByEmail(email, params);
  }

  getByStatus(status: 'active' | 'inactive', params?: Omit<UserSearchParams, 'status'>): Observable<PaginatedResponse<User>> {
    return this.userRepository.getByStatus(status, params);
  }

  getByGender(gender: 'male' | 'female', params?: Omit<UserSearchParams, 'gender'>): Observable<PaginatedResponse<User>> {
    return this.userRepository.getByGender(gender, params);
  }
}
