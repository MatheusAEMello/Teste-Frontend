import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CardComponent, LoadingComponent, ErrorAlertComponent } from '../../../shared/components';
import { UserService, ErrorMessageService } from '../../../core/services';
import { CreateUser } from '../../../core/domain/entities';

@Component({
  selector: 'app-adicionar-usuario',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, CardComponent, LoadingComponent, ErrorAlertComponent],
  templateUrl: './adicionar-usuario.component.html',
  styleUrl: './adicionar-usuario.component.css'
})
export class AdicionarUsuarioComponent {
  private userService = inject(UserService);
  private errorMessageService = inject(ErrorMessageService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  usuarioForm: FormGroup;
  loading = false;
  error: string | null = null;

  constructor() {
    this.usuarioForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      gender: ['male', Validators.required],
      status: ['active', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.usuarioForm.valid) {
      this.loading = true;
      this.error = null;

      const userData: CreateUser = {
        name: this.usuarioForm.value.name,
        email: this.usuarioForm.value.email,
        gender: this.usuarioForm.value.gender,
        status: this.usuarioForm.value.status
      };

      this.userService.create(userData).subscribe({
        next: () => {
          this.router.navigate(['/usuarios/listar']);
        },
        error: (err) => {
          this.loading = false;
          this.error = this.errorMessageService.getErrorMessage(err, 'Erro ao criar usuário. Tente novamente.');
        }
      });
    } else {
      this.usuarioForm.markAllAsTouched();
    }
  }
}
