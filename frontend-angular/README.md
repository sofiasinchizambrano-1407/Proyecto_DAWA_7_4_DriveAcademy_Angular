# DriveAcademy · Frontend

Panel Angular 21 con Bootstrap para administrar cursos de conducción. Permite registrar, buscar, editar y eliminar cursos. El panel también muestra estadísticas y cuatro módulos informativos.

## Ejecutar

Con Node.js 24 LTS, abre una terminal en esta carpeta y ejecuta:

```sh
npm ci
npm start
```

Abre http://localhost:4200/. En Windows también puedes usar `INICIAR_DRIVEACADEMY.cmd`. Si PowerShell bloquea `npm.ps1`, usa `npm.cmd ci` y `npm.cmd start`.

## Código

- `src/app/app.ts` coordina el listado, el formulario y las estadísticas.
- `src/app/components/` contiene el encabezado, el listado, el formulario y el pie.
- `src/app/services/curso.service.ts` conserva los datos en memoria. Al recargar se recuperan los registros de ejemplo.
- `src/styles.css` contiene los estilos propios. Bootstrap se carga desde `angular.json`.

El backend y las pruebas de Postman se explican en [la guía general](../INSTRUCCIONES_Y_DOCUMENTACION.md).
