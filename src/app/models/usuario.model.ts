export interface Usuario {
  id?: number;
  username: string;
  email: string;
  role: 'admin' | 'profesor' | 'estudiante'; // Roles definidos en tu rúbrica
}