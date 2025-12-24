import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Subject } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { 
  CardComponent, 
  LoadingComponent, 
  ErrorAlertComponent, 
  PaginationComponent,
  ActionDropdownComponent,
  SearchInputComponent
} from '../../../shared/components';
import { UserService, ErrorMessageService, ConfirmationService } from '../../../core/services';
import { User, PaginatedResponse } from '../../../core/domain/entities';
import { getStatusBadgeClass, getStatusLabel, getGenderLabel } from '../../../shared/utils';

@Component({
  selector: 'app-listar-usuarios',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    CardComponent, 
    LoadingComponent,
    ErrorAlertComponent,
    PaginationComponent,
    ActionDropdownComponent,
    SearchInputComponent
  ],
  templateUrl: './listar-usuarios.component.html',
  styleUrl: './listar-usuarios.component.css'
})
export class ListarUsuariosComponent implements OnInit {
  private userService = inject(UserService);
  private errorMessageService = inject(ErrorMessageService);
  private confirmationService = inject(ConfirmationService);

  usuarios: User[] = [];
  loading = false;
  error: string | null = null;

  currentPage = 1;
  perPage = 10;
  total = 0;
  totalPages = 0;

  private searchSubject = new Subject<string>();
  searchQuery = '';

  ngOnInit(): void {
    this.loadUsuarios();
    this.setupSearch();
  }

  private setupSearch(): void {
    this.searchSubject.pipe(
      switchMap(query => {
        this.loading = true;
        this.error = null;
        
        const request = query.trim()
          ? this.userService.search(query, { page: this.currentPage, per_page: this.perPage })
          : this.userService.getAll({ page: this.currentPage, per_page: this.perPage });

        return request;
      })
    ).subscribe({
      next: (response) => this.handleResponse(response),
      error: (err) => this.handleError(err)
    });
  }

  onSearchChange(query: string): void {
    this.searchQuery = query;
    this.currentPage = 1;
    this.searchSubject.next(query);
  }

  onSearchClear(): void {
    this.searchQuery = '';
    this.currentPage = 1;
    this.searchSubject.next('');
  }

  loadUsuarios(): void {
    this.loading = true;
    this.error = null;
    
    const request = this.searchQuery.trim()
      ? this.userService.search(this.searchQuery, { page: this.currentPage, per_page: this.perPage })
      : this.userService.getAll({ page: this.currentPage, per_page: this.perPage });

    request.subscribe({
      next: (response) => this.handleResponse(response),
      error: (err) => this.handleError(err)
    });
  }

  private handleResponse(response: PaginatedResponse<User>): void {
    this.usuarios = response.data;
    this.total = response.total;
    this.totalPages = response.totalPages;
    this.currentPage = response.page;
    this.loading = false;
  }

  private handleError(error: unknown): void {
    this.loading = false;
    this.error = this.errorMessageService.getErrorMessage(error, 'Erro ao carregar usuários. Tente novamente.');
  }

  onPageChange(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadUsuarios();
    }
  }

  async onDelete(id: number | string | undefined): Promise<void> {
    if (!id) return;
    
    const userId = typeof id === 'string' ? parseInt(id, 10) : id;
    if (isNaN(userId)) return;

    const confirmed = await this.confirmationService.confirm(
      'Tem certeza que deseja excluir este usuário?',
      'Confirmar exclusão'
    );
    
    if (confirmed) {
      this.loading = true;
      this.error = null;
      
      this.userService.delete(userId).subscribe({
        next: () => this.loadUsuarios(),
        error: (err) => this.handleError(err)
      });
    }
  }

  getStatusBadgeClass = getStatusBadgeClass;
  getStatusLabel = getStatusLabel;
  getGenderLabel = getGenderLabel;

  getActionItems(usuario: User) {
    const id = usuario.id;
    if (!id) return [];
    
    return [
      {
        label: 'Editar',
        icon: 'bi-pencil',
        route: ['/usuarios/editar', id]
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
