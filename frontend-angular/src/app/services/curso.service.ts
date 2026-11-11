import { Injectable } from '@angular/core';
import { Curso, CursoEntrada } from '../models/curso';

/** Servicio local del frontend. La API ASP.NET se prueba independientemente en Postman. */
@Injectable({ providedIn: 'root' })
export class CursoService {
  private cursos: Curso[] = [
    { id: 1, nombre: 'Conducción básica', docente: 'Andrea Morales', activo: true },
    { id: 2, nombre: 'Conducción intermedia', docente: 'Carlos Vera', activo: true },
    { id: 3, nombre: 'Seguridad vial', docente: 'María Zambrano', activo: false }
  ];
  private siguienteId = 4;

  obtenerTodos(): Curso[] { return this.cursos.map(c => ({ ...c })); }
  obtenerPorId(id: number): Curso | undefined { const c = this.cursos.find(c => c.id === id); return c && { ...c }; }
  agregar(datos: CursoEntrada): Curso {
    const nuevo = { id: this.siguienteId++, ...datos };
    this.cursos.push(nuevo); return { ...nuevo };
  }
  actualizar(id: number, datos: CursoEntrada): boolean {
    const indice = this.cursos.findIndex(c => c.id === id);
    if (indice < 0) return false;
    this.cursos[indice] = { id, ...datos }; return true;
  }
  eliminar(id: number): boolean {
    const indice = this.cursos.findIndex(c => c.id === id);
    if (indice < 0) return false;
    this.cursos.splice(indice, 1); return true;
  }
}
