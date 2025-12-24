import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ErrorMessageService {
  
  getErrorMessage(error: unknown, defaultMessage: string): string {
    if (error instanceof HttpErrorResponse) {
      return this.getHttpErrorMessage(error);
    }
    
    if (error instanceof Error) {
      return error.message || defaultMessage;
    }
    
    return defaultMessage;
  }

  private getHttpErrorMessage(error: HttpErrorResponse): string {
    if (error.status === 0) {
      return 'Erro de conexão. Verifique sua internet e tente novamente.';
    }

    if (error.status === 401) {
      return 'Não autorizado. Verifique suas credenciais.';
    }

    if (error.status === 403) {
      return 'Acesso negado. Você não tem permissão para esta ação.';
    }

    if (error.status === 404) {
      return 'Recurso não encontrado.';
    }

    if (error.status === 422) {
      const validationErrors = error.error?.data || error.error;
      if (Array.isArray(validationErrors)) {
        return validationErrors.map((err: any) => err.message || err.field).join(', ');
      }
      return error.error?.message || 'Dados inválidos. Verifique os campos preenchidos.';
    }

    if (error.status >= 500) {
      return 'Erro no servidor. Tente novamente mais tarde.';
    }

    if (error.error?.message) {
      return error.error.message;
    }

    return error.message || 'Ocorreu um erro inesperado. Tente novamente.';
  }
}

