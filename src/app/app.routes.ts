import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard'; 

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  
  // Ruta pública
  { 
    path: 'login', 
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent) 
  },

  // Rutas protegidas (Solo accesibles si hay Token JWT)
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard], // <--- Bloquea el acceso si no estás logueado
    children: [
      { 
        path: 'usuarios', 
        loadComponent: () => import('./pages/usuarios/usuarios.component').then(m => m.UsuariosComponent) 
      },
      { 
        path: 'cursos', 
        loadComponent: () => import('./pages/cursos/cursos.component').then(m => m.CursosComponent) 
      },
      //{ path: '', redirectTo: 'cursos', pathMatch: 'full' }
    ]
  },

  // Comodín: si la ruta no existe, manda al login
  { path: '**', redirectTo: 'login' }
];