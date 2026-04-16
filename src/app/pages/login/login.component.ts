import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  private router = inject(Router);

  // Variables vinculadas al HTML
  user = '';
  password = '';
  errorMessage = '';

  onLogin() {
    // Estas alertas te confirmarán si el código se está ejecutando
    console.log('Datos ingresados:', this.user, this.password);

    if (this.user === 'admin' && this.password === '123456') {
      
      // Guardamos datos para los Guards
      localStorage.setItem('token', 'token_seguro_idat_2026');
      localStorage.setItem('role', 'admin');

      // Navegamos al dashboard
      this.router.navigate(['/dashboard/cursos']);

    } else if (this.user === 'estudiante@idat.edu.pe' && this.password === '123456') {
      
      localStorage.setItem('token', 'token_estudiante');
      localStorage.setItem('role', 'estudiante');
      
      this.router.navigate(['/dashboard/cursos']);

    } else {
      this.errorMessage = 'Credenciales incorrectas. Intenta con admin@idat.edu.pe / 123456';
    }
  }
}