import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CardComponent, LoadingComponent, ErrorAlertComponent } from '../../../shared/components';
import { UserService, ErrorMessageService, ConfirmationService } from '../../../core/services';
import { UpdateUser } from '../../../core/domain/entities';

@Component({
  selector: 'app-editar-usuario',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, CardComponent, LoadingComponent, ErrorAlertComponent],
  templateUrl: './editar-usuario.component.html',
  styleUrl: './editar-usuario.component.css'
})
export class EditarUsuarioComponent implements OnInit {
  private userService = inject(UserService);
  private errorMessageService = inject(ErrorMessageService);
  private confirmationService = inject(ConfirmationService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);

  usuarioForm: FormGroup;
  usuarioId: number | null = null;
  loading = false;
  loadingData = false;
  error: string | null = null;

  constructor() {
    this.usuarioForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      gender: ['male', Validators.required],
      status: ['active', Validators.required]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.usuarioId = parseInt(idParam, 10);
      this.loadUsuario();
    }
  }

  loadUsuario(): void {
    if (!this.usuarioId) return;

    this.loadingData = true;
    this.error = null;

    this.userService.getById(this.usuarioId).subscribe({
      next: (usuario) => {
        this.usuarioForm.patchValue({
          name: usuario.name,
          email: usuario.email,
          gender: usuario.gender,
          status: usuario.status
        });
        this.loadingData = false;
      },
      error: (err) => {
        this.loadingData = false;
        this.error = this.errorMessageService.getErrorMessage(err, 'Erro ao carregar usuário. Tente novamente.');
      }
    });
  }

  async onSubmit(): Promise<void> {
    if (this.usuarioForm.valid && this.usuarioId) {
      const confirmed = await this.confirmationService.confirmEdit('neste usuário');
      if (!confirmed) {
        return;
      }

      this.loading = true;
      this.error = null;

      const userData: UpdateUser = {
        name: this.usuarioForm.value.name,
        email: this.usuarioForm.value.email,
        gender: this.usuarioForm.value.gender,
        status: this.usuarioForm.value.status
      };

      this.userService.update(this.usuarioId, userData).subscribe({
        next: () => {
          this.router.navigate(['/usuarios/listar']);
        },
        error: (err) => {
          this.loading = false;
          this.error = this.errorMessageService.getErrorMessage(err, 'Erro ao atualizar usuário. Tente novamente.');
        }
      });
    } else {
      this.usuarioForm.markAllAsTouched();
    }
  }
}
