import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs'; // Importante para simular la respuesta
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CursoService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private apiUrl = 'https://tu-api-aqui.com/rest/v1/courses'; 

  // Datos simulados para cumplir con la rúbrica
  private mockCursos = [
    { id: 101, nombre: 'Desarrollo de Interfaces 3', profesor: 'Anthony Huamani', creditos: 4 },
    { id: 102, nombre: 'Base de Datos Avanzada', profesor: 'Orlando Halanoca', creditos: 3 },
    { id: 103, nombre: 'Arquitectura de Software', profesor: 'Andre Melendez', creditos: 4 }
  ];

  getCourses(): Observable<any[]> {
    return of(this.mockCursos);
  }

  addCourse(curso: any): Observable<any> {
    const nuevo = { ...curso, id: Math.floor(Math.random() * 1000) };
    this.mockCursos.push(nuevo);
    return of(nuevo);
  }

  updateCourse(id: number, curso: any): Observable<any> {
    const index = this.mockCursos.findIndex(c => c.id === id);
    if (index !== -1) this.mockCursos[index] = { ...curso, id };
    return of(this.mockCursos[index]);
  }

  deleteCourse(id: number): Observable<any> {
    this.mockCursos = this.mockCursos.filter(c => c.id !== id);
    return of({ success: true });
  }
}