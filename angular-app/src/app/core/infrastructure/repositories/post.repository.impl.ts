import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IPostRepository } from '../../domain/repositories/post.repository';
import { Post, CreatePost, UpdatePost, PostSearchParams } from '../../domain/entities/post.entity';
import { PaginatedResponse } from '../../domain/common/paginated-response';
import { HttpClientService } from '../http/http-client.service';
import { isGoRestProvider } from '../config/api.config';

@Injectable({
  providedIn: 'root'
})
export class PostRepositoryImpl implements IPostRepository {
  private readonly endpoint = isGoRestProvider() ? 'posts' : 'api/posts';

  constructor(private httpClient: HttpClientService) {}

  getAll(params?: PostSearchParams): Observable<PaginatedResponse<Post>> {
    return this.httpClient.getPaginated<Post>(this.endpoint, params);
  }

  getById(id: number): Observable<Post> {
    return this.httpClient.get<Post>(`${this.endpoint}/${id}`);
  }

  create(post: CreatePost): Observable<Post> {
    return this.httpClient.post<Post>(this.endpoint, post);
  }

  update(id: number, post: UpdatePost): Observable<Post> {
    return this.httpClient.put<Post>(`${this.endpoint}/${id}`, post);
  }

  delete(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.endpoint}/${id}`);
  }

  search(query: string, params?: PostSearchParams): Observable<PaginatedResponse<Post>> {
    const searchParams: PostSearchParams = {
      ...params,
      title: query
    };
    return this.getAll(searchParams);
  }

  searchByTitle(title: string, params?: Omit<PostSearchParams, 'title'>): Observable<PaginatedResponse<Post>> {
    return this.getAll({ ...params, title });
  }

  getByUserId(userId: number, params?: Omit<PostSearchParams, 'user_id'>): Observable<PaginatedResponse<Post>> {
    const endpoint = isGoRestProvider() 
      ? `users/${userId}/posts`
      : `${this.endpoint}?user_id=${userId}`;
    return this.httpClient.getPaginated<Post>(endpoint, params);
  }
}

