import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { 
  CardComponent, 
  LoadingComponent, 
  ErrorAlertComponent, 
  PaginationComponent,
  ActionDropdownComponent,
  SearchInputComponent,
  UserAutocompleteComponent
} from '../../../shared/components';
import { PostService, UserService, ErrorMessageService, ConfirmationService } from '../../../core/services';
import { Post, PaginatedResponse, User } from '../../../core/domain/entities';

@Component({
  selector: 'app-listar-postagens',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    ReactiveFormsModule,
    CardComponent, 
    LoadingComponent,
    ErrorAlertComponent,
    PaginationComponent,
    ActionDropdownComponent,
    SearchInputComponent,
    UserAutocompleteComponent
  ],
  templateUrl: './listar-postagens.component.html',
  styleUrl: './listar-postagens.component.css'
})
export class ListarPostagensComponent implements OnInit {
  private postService = inject(PostService);
  private userService = inject(UserService);
  private errorMessageService = inject(ErrorMessageService);
  private confirmationService = inject(ConfirmationService);
  private fb = inject(FormBuilder);
  
  postagens: Post[] = [];
  userMap: Map<number, string> = new Map();
  loading = false;
  error: string | null = null;
  
  currentPage = 1;
  perPage = 10;
  total = 0;
  totalPages = 0;

  filterForm: FormGroup;
  userIdControl: FormControl<number | null>;
  private searchSubject = new Subject<string>();
  searchQuery = '';
  selectedUserId: number | null = null;

  constructor() {
    this.userIdControl = this.fb.control<number | null>(null);
    this.filterForm = this.fb.group({
      search: [''],
      userId: this.userIdControl
    });
  }

  ngOnInit(): void {
    this.setupSearch();
    this.loadPostagens();
  }

  private setupSearch(): void {
    this.searchSubject.pipe(
      switchMap(() => {
        this.loading = true;
        this.error = null;
        return this.fetchPosts();
      })
    ).subscribe({
      next: (response) => this.handleResponse(response),
      error: (err) => this.handleError(err)
    });
  }

  onSearchChange(query: string): void {
    this.searchQuery = query;
    this.filterForm.patchValue({ search: query });
    this.currentPage = 1;
    this.searchSubject.next(query);
  }

  onSearchClear(): void {
    this.searchQuery = '';
    this.filterForm.patchValue({ search: '' });
    this.currentPage = 1;
    this.searchSubject.next('');
  }

  onUserFilterChange(user: User | null): void {
    const userId = user?.id;
    if (userId && typeof userId === 'number') {
      this.selectedUserId = userId;
    } else {
      this.selectedUserId = null;
    }
    this.filterForm.patchValue({ userId: this.selectedUserId });
    this.currentPage = 1;
    this.searchSubject.next(this.searchQuery);
  }

  private fetchPosts() {
    const userId = this.selectedUserId;
    const params: any = { page: this.currentPage, per_page: this.perPage };
    
    if (this.searchQuery.trim()) {
      params.title = this.searchQuery.trim();
    }
    
    if (userId) {
      return this.postService.getByUserId(userId, params);
    }

    return this.postService.getAll(params);
  }

  loadPostagens(): void {
    this.loading = true;
    this.error = null;
    
    this.fetchPosts().subscribe({
      next: (response) => {
        this.handleResponse(response);
        this.loadUserNames(response.data);
      },
      error: (err) => this.handleError(err)
    });
  }

  private loadUserNames(posts: Post[]): void {
    const userIds = new Set(posts.map(p => p.user_id).filter(id => id && !this.userMap.has(id)));
    
    userIds.forEach(userId => {
      if (userId) {
        this.userService.getById(userId).subscribe({
          next: (user: User) => {
            this.userMap.set(userId, user.name);
          },
          error: () => {
            this.userMap.set(userId, `ID: ${userId}`);
          }
        });
      }
    });
  }

  private handleResponse(response: PaginatedResponse<Post>): void {
    this.postagens = response.data;
    this.total = response.total;
    this.totalPages = response.totalPages;
    this.currentPage = response.page;
    this.loading = false;
  }

  private handleError(error: unknown): void {
    this.loading = false;
    this.error = this.errorMessageService.getErrorMessage(error, 'Erro ao carregar postagens. Tente novamente.');
  }

  onPageChange(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadPostagens();
    }
  }

  async onDelete(id: number | string | undefined): Promise<void> {
    if (!id) return;
    
    const postId = typeof id === 'string' ? parseInt(id, 10) : id;
    if (isNaN(postId)) return;

    const confirmed = await this.confirmationService.confirm(
      'Tem certeza que deseja excluir esta postagem?',
      'Confirmar exclusão'
    );
    
    if (confirmed) {
      this.loading = true;
      this.error = null;
      
      this.postService.delete(postId).subscribe({
        next: () => this.loadPostagens(),
        error: (err) => this.handleError(err)
      });
    }
  }

  getUserName(userId: number): string {
    return this.userMap.get(userId) || `ID: ${userId}`;
  }

  getActionItems(postagem: Post) {
    const id = postagem.id;
    if (!id) return [];
    
    return [
      {
        label: 'Editar',
        icon: 'bi-pencil',
        route: ['/postagens/editar', id]
      },
      {
        label: 'Excluir',
        icon: 'bi-trash',
        className: 'text-danger',
        action: () => this.onDelete(id)
      }
    ];
  }
}
