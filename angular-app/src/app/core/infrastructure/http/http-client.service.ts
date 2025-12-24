import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { PaginatedResponse } from '../../domain/common/paginated-response';
import { getApiConfig, isPhpProvider } from '../config/api.config';

@Injectable({
  providedIn: 'root'
})
export class HttpClientService {
  private config = getApiConfig();

  constructor(private http: HttpClient) {}

  get<T>(endpoint: string, params?: any): Observable<T> {
    const httpParams = this.buildHttpParams(params);
    const url = this.buildUrl(endpoint);

    return this.http.get<T>(url, { params: httpParams, observe: 'response' })
      .pipe(
        map(response => this.mapResponse<T>(response)),
        catchError(error => this.handleError(error))
      );
  }

  getPaginated<T>(endpoint: string, params?: any): Observable<PaginatedResponse<T>> {
    const httpParams = this.buildHttpParams(params);
    const url = this.buildUrl(endpoint);

    return this.http.get<T[]>(url, { params: httpParams, observe: 'response' })
      .pipe(
        map(response => this.mapPaginatedResponse<T>(response)),
        catchError(error => this.handleError(error))
      );
  }

  post<T>(endpoint: string, body: any): Observable<T> {
    const url = this.buildUrl(endpoint);
    return this.http.post<T>(url, body, { observe: 'response' })
      .pipe(
        map(response => this.mapResponse<T>(response)),
        catchError(error => this.handleError(error))
      );
  }

  put<T>(endpoint: string, body: any): Observable<T> {
    const url = this.buildUrl(endpoint);
    return this.http.put<T>(url, body, { observe: 'response' })
      .pipe(
        map(response => this.mapResponse<T>(response)),
        catchError(error => this.handleError(error))
      );
  }

  patch<T>(endpoint: string, body: any): Observable<T> {
    const url = this.buildUrl(endpoint);
    return this.http.patch<T>(url, body, { observe: 'response' })
      .pipe(
        map(response => this.mapResponse<T>(response)),
        catchError(error => this.handleError(error))
      );
  }

  delete<T>(endpoint: string): Observable<void> {
    const url = this.buildUrl(endpoint);
    return this.http.delete<void>(url)
      .pipe(
        catchError(error => this.handleError(error))
      );
  }

  private buildUrl(endpoint: string): string {
    if (endpoint.startsWith('http')) {
      return endpoint;
    }
    
    const baseUrl = this.config.baseUrl.endsWith('/') 
      ? this.config.baseUrl.slice(0, -1) 
      : this.config.baseUrl;
    
    const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    
    return `${baseUrl}${path}`;
  }

  private buildHttpParams(params?: any): HttpParams {
    let httpParams = new HttpParams();
    
    if (params) {
      Object.keys(params).forEach(key => {
        const value = params[key];
        if (value !== null && value !== undefined && value !== '') {
          httpParams = httpParams.append(key, value.toString());
        }
      });
    }

    return httpParams;
  }

  private mapResponse<T>(response: any): T {
    if (isPhpProvider() && response.body?.data) {
      return response.body.data;
    }
    return response.body || response;
  }

  private mapPaginatedResponse<T>(response: any): PaginatedResponse<T> {
    if (isPhpProvider() && response.body?.data) {
      return {
        data: response.body.data,
        total: response.body.total || response.body.meta?.total || 0,
        page: response.body.page || response.body.meta?.current_page || 1,
        limit: response.body.per_page || response.body.meta?.per_page || 10,
        totalPages: response.body.last_page || response.body.meta?.last_page || Math.ceil((response.body.total || 0) / (response.body.per_page || 10))
      };
    }

    const total = parseInt(response.headers.get('X-Pagination-Total') || '0', 10);
    const page = parseInt(response.headers.get('X-Pagination-Page') || '1', 10);
    const perPage = parseInt(response.headers.get('X-Pagination-Per-Page') || '10', 10);
    const totalPages = Math.ceil(total / perPage);

    return {
      data: response.body || [],
      total,
      page,
      limit: perPage,
      totalPages
    };
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    return throwError(() => error);
  }
}

