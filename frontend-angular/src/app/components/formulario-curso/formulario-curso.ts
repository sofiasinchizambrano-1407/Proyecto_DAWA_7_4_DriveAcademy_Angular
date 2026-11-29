import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Curso, CursoEntrada } from '../../models/curso';
@Component({ selector: 'app-formulario-curso', standalone: true, imports: [CommonModule, FormsModule], templateUrl: './formulario-curso.html' })
export class FormularioCursoComponent implements OnChanges {
  @Input() cursoEditar: Curso | null = null;
  @Output() guardar = new EventEmitter<CursoEntrada>();
  @Output() cancelar = new EventEmitter<void>();
  nombre = ''; docente = ''; activo = true;
  error = '';
  ngOnChanges(changes: SimpleChanges): void {
    if ('cursoEditar' in changes) {
      this.nombre = this.cursoEditar?.nombre ?? '';
      this.docente = this.cursoEditar?.docente ?? '';
      this.activo = this.cursoEditar?.activo ?? true;
      this.error = '';
    }
  }
  enviar(): void {
    const nombre = this.nombre.trim(); const docente = this.docente.trim();
    if (nombre.length < 3 || docente.length < 3) {
      this.error = 'El nombre del curso y del docente requieren al menos 3 caracteres.'; return;
    }
    this.error = '';
    this.guardar.emit({ nombre, docente, activo: this.activo });
    if (!this.cursoEditar) this.limpiar();
  }
  limpiar(): void { this.nombre = ''; this.docente = ''; this.activo = true; this.error = ''; }
}
