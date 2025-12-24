import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'usuarios',
    loadChildren: () => import('./features/usuarios/usuarios.routes').then(m => m.usuariosRoutes)
  },
  {
    path: 'postagens',
    loadChildren: () => import('./features/postagens/postagens.routes').then(m => m.postagensRoutes)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
