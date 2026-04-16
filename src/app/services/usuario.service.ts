import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs'; // Importamos 'of' para simular la respuesta
import { Usuario } from '../models/usuario.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private apiUrl = 'https://tu-api-aqui.com/rest/v1/users'; 

  // Datos de prueba para que tu tabla no salga vacía []
  private mockUsuarios: Usuario[] = [
    { id: 1, username: 'Andre_Admin', email: 'andre@idat.edu.pe', role: 'admin' },
    { id: 2, username: 'Anthony_Dev', email: 'anthony@idat.edu.pe', role: 'profesor' },
    { id: 3, username: 'Orlando_User', email: 'orlando@idat.edu.pe', role: 'estudiante' }
  ];

  getUsers(): Observable<Usuario[]> {
    // En lugar de this.http.get, devolvemos los datos de prueba
    return of(this.mockUsuarios);
  }

  addUser(user: Usuario): Observable<Usuario> {
    // Simulamos que se agrega generando un ID aleatorio
    const nuevoUsuario = { ...user, id: Math.floor(Math.random() * 1000) };
    this.mockUsuarios.push(nuevoUsuario);
    return of(nuevoUsuario);
  }

  updateUser(id: number, user: Usuario): Observable<Usuario> {
    const index = this.mockUsuarios.findIndex(u => u.id === id);
    if (index !== -1) {
      this.mockUsuarios[index] = { ...user, id };
    }
    return of(this.mockUsuarios[index]);
  }

  deleteUser(id: number): Observable<any> {
    this.mockUsuarios = this.mockUsuarios.filter(u => u.id !== id);
    return of({ success: true });
  }
}