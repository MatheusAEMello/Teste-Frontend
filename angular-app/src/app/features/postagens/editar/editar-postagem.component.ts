import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { CardComponent, LoadingComponent, UserAutocompleteComponent, ErrorAlertComponent } from '../../../shared/components';
import { PostService, UserService, ErrorMessageService, ConfirmationService } from '../../../core/services';
import { UpdatePost, User } from '../../../core/domain/entities';

@Component({
  selector: 'app-editar-postagem',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, CardComponent, LoadingComponent, UserAutocompleteComponent, ErrorAlertComponent],
  templateUrl: './editar-postagem.component.html',
  styleUrl: './editar-postagem.component.css'
})
export class EditarPostagemComponent implements OnInit {
  private postService = inject(PostService);
  private userService = inject(UserService);
  private errorMessageService = inject(ErrorMessageService);
  private confirmationService = inject(ConfirmationService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);

  postagemForm: FormGroup;
  postagemId: number | null = null;
  loading = false;
  loadingData = false;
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

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.postagemId = parseInt(idParam, 10);
      this.loadPostagem();
    }
  }

  loadPostagem(): void {
    if (!this.postagemId) return;

    this.loadingData = true;
    this.error = null;

    this.postService.getById(this.postagemId).subscribe({
      next: (postagem) => {
        this.postagemForm.patchValue({
          user_id: postagem.user_id,
          title: postagem.title,
          body: postagem.body
        });
        if (postagem.user_id) {
          this.userService.getById(postagem.user_id).subscribe({
            next: (user) => {
              this.selectedUser = user;
            },
            error: () => {
              this.selectedUser = null;
            }
          });
        }
        this.loadingData = false;
      },
      error: (err) => {
        this.loadingData = false;
        this.error = this.errorMessageService.getErrorMessage(err, 'Erro ao carregar postagem. Tente novamente.');
      }
    });
  }

  onUserSelected(user: User | null): void {
    this.selectedUser = user;
    if (user?.id && typeof user.id === 'number') {
      this.postagemForm.patchValue({ user_id: user.id });
      this.postagemForm.get('user_id')?.updateValueAndValidity();
    } else {
      this.postagemForm.patchValue({ user_id: null });
      this.postagemForm.get('user_id')?.markAsTouched();
    }
  }

  async onSubmit(): Promise<void> {
    if (this.postagemForm.valid && this.postagemId) {
      const confirmed = await this.confirmationService.confirmEdit('nesta postagem');
      if (!confirmed) {
        return;
      }

      const userId = this.postagemForm.value.user_id;
      if (!userId || typeof userId !== 'number' || userId <= 0) {
        this.postagemForm.get('user_id')?.setErrors({ required: true });
        this.postagemForm.get('user_id')?.markAsTouched();
        this.postagemForm.markAllAsTouched();
        return;
      }

      this.loading = true;
      this.error = null;

      const postData: UpdatePost = {
        user_id: userId,
        title: this.postagemForm.value.title,
        body: this.postagemForm.value.body
      };

      this.postService.update(this.postagemId, postData).subscribe({
        next: () => {
          this.router.navigate(['/postagens/listar']);
        },
        error: (err) => {
          this.loading = false;
          this.error = this.errorMessageService.getErrorMessage(err, 'Erro ao atualizar postagem. Tente novamente.');
        }
      });
    } else {
      this.postagemForm.markAllAsTouched();
    }
  }
}
