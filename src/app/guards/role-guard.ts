//Revisa si el usuario tiene el permiso necesario (admin, profesor, etc)
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const roleGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const userRole = localStorage.getItem('role'); // Obtenemos el rol guardado
  const expectedRole = route.data['expectedRole']; // Obtenemos el rol que pide la ruta

  // Verificamos si el rol coincide
  if (userRole === expectedRole) {
    return true;
  }

  // Si no es el rol esperado, lo mandamos a cursos por defecto
  console.warn('Acceso denegado: No tienes el rol de:', expectedRole);
  router.navigate(['/dashboard/cursos']);
  return false;
};