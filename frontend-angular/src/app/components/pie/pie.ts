import { Component } from '@angular/core';
@Component({ selector: 'app-pie', standalone: true, templateUrl: './pie.html' })
export class PieComponent { anio = new Date().getFullYear(); }
