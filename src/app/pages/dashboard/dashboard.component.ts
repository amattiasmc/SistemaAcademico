import { Component, inject } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive, RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  // CRUCIAL: Agregar estos tres en imports para que funcionen los clics y el outlet
  imports: [RouterOutlet, RouterLink, RouterLinkActive,RouterModule], 
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {
  private router = inject(Router);

  // Función para cerrar sesión (Punto 3 de la rúbrica)
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    this.router.navigate(['/login']);
  }
}
