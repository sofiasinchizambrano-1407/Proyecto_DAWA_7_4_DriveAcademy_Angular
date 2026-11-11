export interface Curso {
  id: number;
  nombre: string;
  docente: string;
  activo: boolean;
}
export type CursoEntrada = Omit<Curso, 'id'>;
