import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.html',
})
export class UsuariosComponent implements OnInit {
  private cdr = inject(ChangeDetectorRef);
  private usuarioService = inject(UsuarioService);

  listaUsuarios: any[] = [];
  loading: boolean = true;
  isSubmitting: boolean = false; // Para bloquear botones al guardar

  // Objeto del formulario
  userForm: any = { id: 0, username: '', email: '', password: '', role: 'estudiante' };
  isEdit: boolean = false;

  ngOnInit(): void {
    this.obtenerUsuarios();
  }

  obtenerUsuarios() {
    this.loading = true;
    this.usuarioService.getUsers().subscribe({
      next: (data) => {
        this.listaUsuarios = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al obtener usuarios:', err);
        this.loading = false;
      }
    });
  }

  prepararNuevo() {
    this.isEdit = false;
    this.userForm = { id: 0, username: '', email: '', password: '', role: 'estudiante' };
  }

  prepararEditar(user: any) {
    this.isEdit = true;
    // Copia profunda para evitar editar la fila de la tabla antes de guardar
    this.userForm = { ...user, password: '' }; 
  }

  guardarUsuario() {
    // Validación básica
    if (!this.userForm.username || !this.userForm.email || (!this.isEdit && !this.userForm.password)) {
      alert('Por favor, completa todos los campos obligatorios.');
      return;
    }

    this.isSubmitting = true;

    if (this.isEdit) {
      this.usuarioService.updateUser(this.userForm.id, this.userForm).subscribe({
        next: () => {
          this.finalizarGuardado();
        },
        error: (err) => {
          console.error('Error al actualizar:', err);
          this.isSubmitting = false;
        }
      });
    } else {
      this.usuarioService.addUser(this.userForm).subscribe({
        next: () => {
          this.finalizarGuardado();
        },
        error: (err) => {
          console.error('Error al crear:', err);
          this.isSubmitting = false;
        }
      });
    }
  }

  // Función auxiliar para limpiar el proceso de guardado
  private finalizarGuardado() {
    this.obtenerUsuarios();
    this.isSubmitting = false;
    this.prepararNuevo(); // Limpia el formulario
    // Aquí podrías cerrar el modal manualmente si usas Bootstrap con:
    // document.getElementById('btnCerrarModal')?.click();
    this.cdr.detectChanges();
  }

  eliminarUsuario(id: number) {
    if (confirm('¿Estás seguro de que deseas eliminar a este usuario?')) {
      this.usuarioService.deleteUser(id).subscribe({
        next: () => {
          this.obtenerUsuarios();
        },
        error: (err) => console.error('Error al eliminar:', err)
      });
    }
  }
}