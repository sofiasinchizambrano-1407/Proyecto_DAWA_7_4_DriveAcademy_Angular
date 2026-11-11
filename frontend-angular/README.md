# DriveAcademy - Gestión de cursos de manejo

Proyecto Angular basado en el proyecto de tareas entregado, transformado en un sistema académico de conducción.

## Funciones
- Dashboard de estadísticas.
- Catálogo de 3 cursos con 13 módulos.
- Seguimiento de módulos completados y progreso.
- Inscripción de estudiantes con validación básica.
- Listado, búsqueda y eliminación de estudiantes.
- Persistencia local en `localStorage` (sin servidor ni base de datos).

## Ejecutar
1. Instalar Node.js compatible con Angular 22.
2. Abrir terminal en esta carpeta.
3. `npm install`
4. `npm start`
5. Visitar `http://localhost:4200/`.

Si PowerShell bloquea npm.ps1, usar `npm.cmd install` y `npm.cmd start` en Windows.

## Estructura
- `src/app/app.ts`: modelos, datos, lógica y persistencia.
- `src/app/app.html`: dashboard, cursos, módulos, estudiantes e inscripciones.
- `src/app/app.css`: diseño responsive.
- `src/app/components/header` y `footer`: componentes reutilizables.

## Limitaciones
Demostración académica frontend. El progreso de los módulos es global, no individual por alumno. No incluye autenticación, backend, pagos ni certificaciones oficiales. Los datos guardados en localStorage son específicos del navegador y se pierden si se borra su almacenamiento.

## Inicio rapido en Windows (.cmd)
Haz doble clic en `INICIAR_DRIVEACADEMY.cmd`. El archivo comprueba Node.js y npm, instala dependencias si aun no existen e inicia Angular. Abre `http://localhost:4200/` en tu navegador. Mantén la ventana abierta mientras utilizas la aplicación.
