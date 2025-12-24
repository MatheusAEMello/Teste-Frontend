import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormBuilder, FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { CardComponent, LoadingComponent, UserAutocompleteComponent, ErrorAlertComponent } from '../../../shared/components';
import { PostService, ErrorMessageService } from '../../../core/services';
import { CreatePost, User } from '../../../core/domain/entities';

@Component({
  selector: 'app-adicionar-postagem',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, CardComponent, LoadingComponent, UserAutocompleteComponent, ErrorAlertComponent],
  templateUrl: './adicionar-postagem.component.html',
  styleUrl: './adicionar-postagem.component.css'
})
export class AdicionarPostagemComponent {
  private postService = inject(PostService);
  private errorMessageService = inject(ErrorMessageService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  postagemForm: FormGroup;
  loading = false;
  error: string | null = null;
  selectedUser: User | null = null;

  get userIdControl() {
    return this.postagemForm.get('user_id') as FormControl;
  }

  constructor() {
    this.postagemForm = this.fb.group({
      user_id: [null, Validators.required],
      title: ['', [Validators.required, Validators.minLength(5)]],
      body: ['', [Validators.required, Validators.minLength(20)]]
    });
  }

  onUserSelected(user: User | null): void {
    this.selectedUser = user;
    if (user?.id && typeof user.id === 'number' && user.id > 0) {
      this.postagemForm.patchValue({ user_id: user.id });
      this.postagemForm.get('user_id')?.updateValueAndValidity();
    } else {
      this.postagemForm.patchValue({ user_id: null });
      this.postagemForm.get('user_id')?.markAsTouched();
    }
  }

  onSubmit(): void {
    const userId = this.postagemForm.value.user_id;
    
    if (!userId || typeof userId !== 'number' || userId <= 0) {
      this.postagemForm.get('user_id')?.setErrors({ required: true });
      this.postagemForm.get('user_id')?.markAsTouched();
      this.postagemForm.markAllAsTouched();
      return;
    }

    if (this.postagemForm.valid) {
      this.loading = true;
      this.error = null;

      const postData: CreatePost = {
        user_id: userId,
        title: this.postagemForm.value.title,
        body: this.postagemForm.value.body
      };

      this.postService.create(postData).subscribe({
        next: () => {
          this.router.navigate(['/postagens/listar']);
        },
        error: (err) => {
          this.loading = false;
          this.error = this.errorMessageService.getErrorMessage(err, 'Erro ao criar postagem. Tente novamente.');
        }
      });
    } else {
      this.postagemForm.markAllAsTouched();
    }
  }
}
