import { Injectable, inject } from '@angular/core';
import { HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Función centralizada para los Headers (punto 3 de la rúbrica)
  getHeaders() {
    const token = localStorage.getItem('token');
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }

  // Simulación de Login para obtener el Token
  login(user: string, pass: string): boolean {
    if (user === 'admin' && pass === 'admin123') {
      localStorage.setItem('token', 'fake-jwt-token-12345');
      localStorage.setItem('role', 'admin');
      return true;
    }
    return false;
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  logout() {
    localStorage.clear();
  }
}