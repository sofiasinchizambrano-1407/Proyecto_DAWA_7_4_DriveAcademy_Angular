import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Curso } from '../../models/curso';
@Component({ selector: 'app-lista-cursos', standalone: true, imports: [CommonModule, FormsModule], templateUrl: './lista-cursos.html' })
export class ListaCursosComponent {
  @Input() cursos: Curso[] = [];
  @Output() editar = new EventEmitter<Curso>();
  @Output() eliminar = new EventEmitter<Curso>();
  filtro = '';
  get filtrados(): Curso[] {
    const q = this.filtro.toLowerCase().trim();
    return this.cursos.filter(c => `${c.id} ${c.nombre} ${c.docente}`.toLowerCase().includes(q));
  }
}
