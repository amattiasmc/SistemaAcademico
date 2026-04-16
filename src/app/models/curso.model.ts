export interface Curso {
  id?: number;         // El ID suele ser opcional al crear uno nuevo
  nombre: string;
  profesor: string;
  descripcion?: string; // Opcional
  duracion?: string;    // Opcional (ej: "4 semanas")
}