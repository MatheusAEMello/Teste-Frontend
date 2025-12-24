import { Routes } from '@angular/router';

export const postagensRoutes: Routes = [
  {
    path: 'listar',
    loadComponent: () => import('./listar/listar-postagens.component').then(m => m.ListarPostagensComponent)
  },
  {
    path: 'adicionar',
    loadComponent: () => import('./adicionar/adicionar-postagem.component').then(m => m.AdicionarPostagemComponent)
  },
  {
    path: 'editar/:id',
    loadComponent: () => import('./editar/editar-postagem.component').then(m => m.EditarPostagemComponent)
  },
  {
    path: '',
    redirectTo: 'listar',
    pathMatch: 'full'
  }
];

