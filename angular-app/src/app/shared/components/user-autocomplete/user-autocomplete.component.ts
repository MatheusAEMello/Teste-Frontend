import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Subject, debounceTime, distinctUntilChanged, switchMap, catchError, of } from 'rxjs';
import { UserService } from '../../../core/services';
import { User } from '../../../core/domain/entities';

@Component({
  selector: 'app-user-autocomplete',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-autocomplete.component.html',
  styleUrl: './user-autocomplete.component.css'
})
export class UserAutocompleteComponent implements OnInit, OnDestroy {
  private userService = inject(UserService);
  private searchSubject = new Subject<string>();

  @Input() control!: FormControl;
  @Input() label: string = 'Usuário';
  @Input() placeholder: string = 'Buscar usuário...';
  @Input() required: boolean = true;
  @Output() userSelected = new EventEmitter<User | null>();

  filteredUsers: User[] = [];
  showDropdown = false;
  loading = false;
  selectedUser: User | null = null;
  searchControl = new FormControl('');

  ngOnInit(): void {
    this.setupSearch();
    
    if (this.control.value) {
      this.loadUserById(this.control.value);
    }
  }

  ngOnDestroy(): void {
    this.searchSubject.complete();
  }

  private setupSearch(): void {
    this.searchSubject.pipe(
      debounceTime(400),
      distinctUntilChanged(),
      switchMap(query => {
        const trimmedQuery = query?.trim() || '';
        
        if (trimmedQuery.length < 2) {
          this.filteredUsers = [];
          this.showDropdown = false;
          return of({ data: [], total: 0, page: 1, limit: 10, totalPages: 0 });
        }
        
        this.loading = true;
        return this.userService.search(trimmedQuery, { per_page: 10 }).pipe(
          catchError(() => {
            this.loading = false;
            this.filteredUsers = [];
            this.showDropdown = false;
            return of({ data: [], total: 0, page: 1, limit: 10, totalPages: 0 });
          })
        );
      })
    ).subscribe({
      next: (response) => {
        this.filteredUsers = response.data;
        this.loading = false;
        this.showDropdown = this.filteredUsers.length > 0;
      },
      error: () => {
        this.loading = false;
        this.filteredUsers = [];
        this.showDropdown = false;
      }
    });
  }

  onSearchChange(): void {
    const query = this.searchControl.value || '';
    
    if (this.selectedUser && query !== `${this.selectedUser.name} (${this.selectedUser.email})`) {
      this.selectedUser = null;
      this.control.setValue(null);
    }
    
    this.searchSubject.next(query);
  }

  selectUser(user: User): void {
    this.selectedUser = user;
    this.searchControl.setValue(`${user.name} (${user.email})`, { emitEvent: false });
    this.control.setValue(user.id);
    this.userSelected.emit(user);
    this.showDropdown = false;
  }

  clearSelection(): void {
    this.selectedUser = null;
    this.searchControl.setValue('');
    this.control.setValue(null);
    this.filteredUsers = [];
    this.showDropdown = false;
    this.userSelected.emit(null);
  }

  onFocus(): void {
    if (this.filteredUsers.length > 0) {
      this.showDropdown = true;
    }
  }

  onBlur(): void {
    setTimeout(() => {
      this.showDropdown = false;
    }, 200);
  }

  private loadUserById(userId: number): void {
    this.loading = true;
    this.userService.getById(userId).subscribe({
      next: (user) => {
        this.selectedUser = user;
        this.searchControl.setValue(`${user.name} (${user.email})`, { emitEvent: false });
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}

