import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class ConfirmationService {
  
  async confirm(message: string, title: string = 'Confirmar ação'): Promise<boolean> {
    const result = await Swal.fire({
      title: title,
      text: message,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sim',
      cancelButtonText: 'Não',
      reverseButtons: true
    });
    
    return result.isConfirmed;
  }

  async confirmEdit(entityName: string): Promise<boolean> {
    const result = await Swal.fire({
      title: 'Confirmar edição',
      text: `Deseja realmente salvar as alterações ${entityName}?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Sim, salvar',
      cancelButtonText: 'Cancelar',
      reverseButtons: true
    });
    
    return result.isConfirmed;
  }
}

