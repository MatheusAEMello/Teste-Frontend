import { Routes } from '@angular/router';

export const usuariosRoutes: Routes = [
  {
    path: 'listar',
    loadComponent: () => import('./listar/listar-usuarios.component').then(m => m.ListarUsuariosComponent)
  },
  {
    path: 'adicionar',
    loadComponent: () => import('./adicionar/adicionar-usuario.component').then(m => m.AdicionarUsuarioComponent)
  },
  {
    path: 'editar/:id',
    loadComponent: () => import('./editar/editar-usuario.component').then(m => m.EditarUsuarioComponent)
  },
  {
    path: '',
    redirectTo: 'listar',
    pathMatch: 'full'
  }
];

