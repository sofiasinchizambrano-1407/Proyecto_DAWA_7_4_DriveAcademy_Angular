import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EncabezadoComponent } from './components/encabezado/encabezado';
import { ListaCursosComponent } from './components/lista-cursos/lista-cursos';
import { FormularioCursoComponent } from './components/formulario-curso/formulario-curso';
import { PieComponent } from './components/pie/pie';
import { Curso, CursoEntrada } from './models/curso';
import { CursoService } from './services/curso.service';

@Component({ selector: 'app-root', standalone: true, imports: [CommonModule, EncabezadoComponent, ListaCursosComponent, FormularioCursoComponent, PieComponent], templateUrl: './app.html', styleUrl: './app.css' })
export class App {
  cursos: Curso[] = [];
  cursoEditar: Curso | null = null;
  aviso = '';
  mostrarModulos = false;
  modulos = [
    { titulo: 'Normas y señalización', descripcion: 'Señales reglamentarias, preventivas e informativas.', etiqueta: 'TEORÍA', duracion: '4 h' },
    { titulo: 'Conocimiento del vehículo', descripcion: 'Pedales, tablero, chequeo previo y ergonomía.', etiqueta: 'TEORÍA', duracion: '3 h' },
    { titulo: 'Maniobras prácticas', descripcion: 'Arranque, frenado, giros y estacionamiento.', etiqueta: 'PRÁCTICA', duracion: '8 h' },
    { titulo: 'Conducción segura', descripcion: 'Conducción preventiva en escenarios urbanos.', etiqueta: 'PRÁCTICA', duracion: '6 h' }
  ];
  constructor(private cursoService: CursoService) { this.cargar(); }
  cargar(): void { this.cursos = this.cursoService.obtenerTodos(); }
  get activos(): number { return this.cursos.filter(c => c.activo).length; }
  get inactivos(): number { return this.cursos.filter(c => !c.activo).length; }
  guardarCurso(datos: CursoEntrada): void {
    if (this.cursoEditar) {
      this.cursoService.actualizar(this.cursoEditar.id, datos);
      this.aviso = `Curso «${datos.nombre}» actualizado correctamente.`;
      this.cursoEditar = null;
    } else {
      this.cursoService.agregar(datos);
      this.aviso = `Curso «${datos.nombre}» registrado correctamente.`;
    }
    this.cargar();
  }
  editarCurso(curso: Curso): void { this.cursoEditar = { ...curso }; this.aviso = ''; window.scrollTo({ top: 0, behavior: 'smooth' }); }
  eliminarCurso(curso: Curso): void {
    if (!confirm(`¿Eliminar el curso «${curso.nombre}»?`)) return;
    this.cursoService.eliminar(curso.id);
    if (this.cursoEditar?.id === curso.id) this.cursoEditar = null;
    this.aviso = `Curso «${curso.nombre}» eliminado.`;
    this.cargar();
  }
  cancelarEdicion(): void { this.cursoEditar = null; }
}
