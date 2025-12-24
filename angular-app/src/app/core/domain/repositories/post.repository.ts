import { Observable } from 'rxjs';
import { Post, CreatePost, UpdatePost, PostSearchParams } from '../entities/post.entity';
import { PaginatedResponse } from '../common/paginated-response';

export interface IPostRepository {
  getAll(params?: PostSearchParams): Observable<PaginatedResponse<Post>>;
  getById(id: number): Observable<Post>;
  create(post: CreatePost): Observable<Post>;
  update(id: number, post: UpdatePost): Observable<Post>;
  delete(id: number): Observable<void>;
  search(query: string, params?: PostSearchParams): Observable<PaginatedResponse<Post>>;
  searchByTitle(title: string, params?: Omit<PostSearchParams, 'title'>): Observable<PaginatedResponse<Post>>;
  getByUserId(userId: number, params?: Omit<PostSearchParams, 'user_id'>): Observable<PaginatedResponse<Post>>;
}

