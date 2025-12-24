import { Observable } from 'rxjs';
import { User, CreateUser, UpdateUser, UserSearchParams } from '../entities/user.entity';
import { PaginatedResponse } from '../common/paginated-response';

export interface IUserRepository {
  getAll(params?: UserSearchParams): Observable<PaginatedResponse<User>>;
  getById(id: number): Observable<User>;
  create(user: CreateUser): Observable<User>;
  update(id: number, user: UpdateUser): Observable<User>;
  delete(id: number): Observable<void>;
  search(query: string, params?: UserSearchParams): Observable<PaginatedResponse<User>>;
  searchByName(name: string, params?: Omit<UserSearchParams, 'name'>): Observable<PaginatedResponse<User>>;
  searchByEmail(email: string, params?: Omit<UserSearchParams, 'email'>): Observable<PaginatedResponse<User>>;
  getByStatus(status: 'active' | 'inactive', params?: Omit<UserSearchParams, 'status'>): Observable<PaginatedResponse<User>>;
  getByGender(gender: 'male' | 'female', params?: Omit<UserSearchParams, 'gender'>): Observable<PaginatedResponse<User>>;
}

