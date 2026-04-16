import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'https://tu-api-ejemplo.com'; // Aquí irá la URL de la API

  login(credentials: any) {
    return this.http.post(`${this.apiUrl}/login`, credentials).pipe(
      tap((res: any) => {
        //Almacenar JWT
        localStorage.setItem('token', res.token);
        localStorage.setItem('role', res.role); 
      })
    );
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  }

  obtenerRol() {
    return localStorage.getItem('role');
  }
}