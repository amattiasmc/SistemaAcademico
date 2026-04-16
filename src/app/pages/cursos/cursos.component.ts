import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CursoService } from '../../services/curso.service'; 

@Component({
  selector: 'app-cursos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cursos.html'
})
export class CursosComponent implements OnInit {
  private cdr = inject(ChangeDetectorRef);
  private cursoService = inject(CursoService);

  listaCursos: any[] = [];
  loading: boolean = true;
  isSubmitting: boolean = false; // Control para bloquear botones al guardar

  // Objeto para el formulario
  cursoForm: any = { id: 0, nombre: '', profesor: '', creditos: 0 };
  isEdit: boolean = false;

  ngOnInit(): void {
    this.obtenerCursos();
  }

  obtenerCursos() {
    this.loading = true;
    this.cursoService.getCourses().subscribe({
      next: (data) => {
        this.listaCursos = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar cursos:', err);
        this.loading = false;
      }
    });
  }

  prepararNuevo() {
    this.isEdit = false;
    this.cursoForm = { id: 0, nombre: '', profesor: '', creditos: 1 };
  }

  prepararEditar(curso: any) {
    this.isEdit = true;
    // Usamos el spread operator para no editar la fila de la tabla en tiempo real
    this.cursoForm = { ...curso };
  }

  guardarCurso() {
    if (!this.cursoForm.nombre || !this.cursoForm.profesor || this.cursoForm.creditos <= 0) {
      alert('Por favor, completa todos los campos correctamente.');
      return;
    }

    this.isSubmitting = true;

    if (this.isEdit) {
      this.cursoService.updateCourse(this.cursoForm.id, this.cursoForm).subscribe({
        next: () => {
          this.finalizarAccion();
        },
        error: (err) => {
          console.error('Error al actualizar curso:', err);
          this.isSubmitting = false;
        }
      });
    } else {
      this.cursoService.addCourse(this.cursoForm).subscribe({
        next: () => {
          this.finalizarAccion();
        },
        error: (err) => {
          console.error('Error al crear curso:', err);
          this.isSubmitting = false;
        }
      });
    }
  }

  // Función para refrescar y limpiar después de guardar/editar
  private finalizarAccion() {
    this.obtenerCursos();
    this.isSubmitting = false;
    this.prepararNuevo(); 
    this.cdr.detectChanges();
    // Si usas un modal de Bootstrap, aquí podrías cerrarlo con JS si fuera necesario
  }

  eliminarCurso(id: number) {
    if (confirm('¿Estás seguro de que deseas eliminar este curso?')) {
      this.cursoService.deleteCourse(id).subscribe({
        next: () => {
          this.obtenerCursos();
        },
        error: (err) => console.error('Error al eliminar curso:', err)
      });
    }
  }
}