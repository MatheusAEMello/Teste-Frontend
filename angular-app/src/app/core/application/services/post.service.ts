import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PostRepositoryImpl } from '../../infrastructure/repositories/post.repository.impl';
import { Post, CreatePost, UpdatePost, PostSearchParams } from '../../domain/entities/post.entity';
import { PaginatedResponse } from '../../domain/common/paginated-response';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private postRepository = inject(PostRepositoryImpl);

  getAll(params?: PostSearchParams): Observable<PaginatedResponse<Post>> {
    return this.postRepository.getAll(params);
  }

  getById(id: number): Observable<Post> {
    return this.postRepository.getById(id);
  }

  create(post: CreatePost): Observable<Post> {
    return this.postRepository.create(post);
  }

  update(id: number, post: UpdatePost): Observable<Post> {
    return this.postRepository.update(id, post);
  }

  delete(id: number): Observable<void> {
    return this.postRepository.delete(id);
  }

  search(query: string, params?: PostSearchParams): Observable<PaginatedResponse<Post>> {
    return this.postRepository.search(query, params);
  }

  searchByTitle(title: string, params?: Omit<PostSearchParams, 'title'>): Observable<PaginatedResponse<Post>> {
    return this.postRepository.searchByTitle(title, params);
  }

  getByUserId(userId: number, params?: Omit<PostSearchParams, 'user_id'>): Observable<PaginatedResponse<Post>> {
    return this.postRepository.getByUserId(userId, params);
  }
}

