import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';

type Modulo = { id:number; titulo:string; horas:number; completado:boolean; descripcion:string };
type Curso = { id:number; nombre:string; nivel:string; descripcion:string; modulos:Modulo[] };
type Alumno = { id:number; nombre:string; correo:string; cursoId:number };
@Component({selector:'app-root',standalone:true,imports:[CommonModule,FormsModule,Header,Footer],templateUrl:'./app.html',styleUrl:'./app.css'})
export class App implements OnInit {
 vista='inicio'; cursoSeleccionado=1; filtro=''; nombre=''; correo=''; cursoInscripcion=1; aviso='';
 cursos:Curso[]=[
 {id:1,nombre:'Conducción básica',nivel:'Principiante',descripcion:'Aprende a conducir desde cero, con teoría y práctica.',modulos:[
 {id:1,titulo:'Señales de tránsito',horas:4,completado:false,descripcion:'Señalización reglamentaria, preventiva e informativa.'},
 {id:2,titulo:'Conoce tu vehículo',horas:3,completado:false,descripcion:'Controles, tablero, inspección y seguridad.'},
 {id:3,titulo:'Arranque y frenado',horas:5,completado:false,descripcion:'Uso de pedales, dirección y control inicial.'},
 {id:4,titulo:'Estacionamiento',horas:6,completado:false,descripcion:'Maniobras de parqueo y reversa.'},
 {id:5,titulo:'Conducción urbana',horas:8,completado:false,descripcion:'Intersecciones, giros y circulación segura.'}]},
 {id:2,nombre:'Conducción intermedia',nivel:'Intermedio',descripcion:'Perfecciona tus maniobras y conducción defensiva.',modulos:[
 {id:1,titulo:'Cambios de carril',horas:4,completado:false,descripcion:'Espejos, puntos ciegos y señalización.'},
 {id:2,titulo:'Maniobras avanzadas',horas:6,completado:false,descripcion:'Pendientes, reversa y espacios reducidos.'},
 {id:3,titulo:'Conducción defensiva',horas:5,completado:false,descripcion:'Anticipación y distancias de seguridad.'},
 {id:4,titulo:'Situaciones de riesgo',horas:5,completado:false,descripcion:'Lluvia, baja visibilidad y emergencias.'}]},
 {id:3,nombre:'Seguridad vial',nivel:'Todos los niveles',descripcion:'Normas, prevención y respuesta ante incidentes.',modulos:[
 {id:1,titulo:'Normativa vial',horas:4,completado:false,descripcion:'Deberes y responsabilidades del conductor.'},
 {id:2,titulo:'Señalización',horas:3,completado:false,descripcion:'Interpretación de señales y marcas viales.'},
 {id:3,titulo:'Prevención de accidentes',horas:5,completado:false,descripcion:'Factores humanos y prevención de riesgos.'},
 {id:4,titulo:'Primeros auxilios',horas:4,completado:false,descripcion:'Actuación inicial ante siniestros.'}]}];
 alumnos:Alumno[]=[];
 ngOnInit(){try{const s=localStorage.getItem('driveacademy_v1');if(s){const d=JSON.parse(s);if(Array.isArray(d.cursos)&&Array.isArray(d.alumnos)){this.cursos=d.cursos;this.alumnos=d.alumnos;}}}catch{}}
 guardar(){try{localStorage.setItem('driveacademy_v1',JSON.stringify({cursos:this.cursos,alumnos:this.alumnos}));}catch{}}
 get cursoActual(){return this.cursos.find(c=>c.id===this.cursoSeleccionado)||this.cursos[0]}
 get totalModulos(){return this.cursos.reduce((a,c)=>a+c.modulos.length,0)}
 get terminados(){return this.cursos.reduce((a,c)=>a+c.modulos.filter(m=>m.completado).length,0)}
 get progreso(){return this.totalModulos?Math.round(this.terminados/this.totalModulos*100):0}
 avance(c:Curso){return Math.round(c.modulos.filter(m=>m.completado).length/c.modulos.length*100)}
 horas(c:Curso){return c.modulos.reduce((a,m)=>a+m.horas,0)}
 abrirCurso(id:number){this.cursoSeleccionado=id;this.vista='modulos'}
 alternar(m:Modulo){m.completado=!m.completado;this.guardar()}
 inscribir(){this.aviso='';const n=this.nombre.trim(),e=this.correo.trim();if(n.length<3||!/^\S+@\S+\.\S+$/.test(e)){this.aviso='Ingresa un nombre válido y un correo electrónico correcto.';return}this.alumnos.push({id:Date.now(),nombre:n,correo:e,cursoId:Number(this.cursoInscripcion)});this.nombre='';this.correo='';this.aviso='Estudiante registrado correctamente.';this.guardar()}
 eliminar(id:number){this.alumnos=this.alumnos.filter(a=>a.id!==id);this.guardar()}
 nombreCurso(id:number){return this.cursos.find(c=>c.id===id)?.nombre||'Curso no disponible'}
 get alumnosFiltrados(){const f=this.filtro.toLowerCase().trim();return this.alumnos.filter(a=>a.nombre.toLowerCase().includes(f)||a.correo.toLowerCase().includes(f)||this.nombreCurso(a.cursoId).toLowerCase().includes(f))}
}