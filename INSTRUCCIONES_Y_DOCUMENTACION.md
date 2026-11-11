# DriveAcademy — Proyecto Integrador del Primer Parcial
**Asignatura:** Desarrollo de Aplicaciones Web Avanzado
**Tema:** Sistema web de gestión de cursos, contextualizado en una escuela de manejo.

## Introducción
DriveAcademy es un sistema académico para administrar cursos de conducción. Su frontend utiliza Angular y Bootstrap para visualizar, registrar, editar y eliminar cursos. Su backend utiliza ASP.NET Core Web API y organiza el código en modelo, servicio y controlador; los registros se almacenan en una lista en memoria. El propósito es demostrar los conceptos estudiados en las semanas 1 a 8.

## Arquitectura y alcance
- **Frontend Angular:** componentes independientes de encabezado, lista, formulario y pie de página; un componente principal integra la vista. Incluye `ngModel`, `*ngFor`, `*ngIf`, interpolación y eventos `(click)`. Un `CursoService` local mantiene los datos en memoria en el navegador. Bootstrap se utiliza para grillas, formularios, botones, tablas y alertas, con CSS propio.
- **Backend ASP.NET Core Web API:** `Models/Curso.cs`, `Services/CursoService.cs`, `Controllers/CursosController.cs` y `Program.cs`. El servicio, registrado como singleton mediante inyección de dependencias, mantiene una lista inicial de tres cursos y expone los cinco métodos CRUD.
- **Importante:** el frontend NO consume la API por HttpClient, porque la rúbrica indica que este consumo no es obligatorio. **Son dos listas independientes**. Los cambios hechos en Angular no aparecerán en Postman y viceversa. Al recargar Angular o reiniciar la API, se recuperan los tres cursos iniciales. No hay SQL Server, Entity Framework, login ni Docker.
- **Módulos de conducción:** los cuatro módulos visibles al pulsar «Explorar módulos» son tarjetas informativas de ejemplo; el CRUD obligatorio se aplica a la entidad **Curso**.

## Campos del modelo
`Id` (entero), `Nombre` (texto, mínimo 3 caracteres), `Docente` (texto, mínimo 3 caracteres) y `Activo` (booleano).

## Cómo iniciar en Windows
1. Descomprime el ZIP. Instala **Node.js LTS** y **.NET SDK 8** (o superior con compatibilidad para net8.0).
2. Ejecuta `INICIAR_FRONTEND.cmd` desde la carpeta raíz y abre `http://localhost:4200/`.
3. Ejecuta `INICIAR_BACKEND.cmd` en otra ventana. La API escucha en `http://localhost:5077/api/cursos`.
4. En PowerShell, si quieres lanzar un CMD desde la carpeta actual, debes anteponer `./` o ` .\ ` (sin espacios). Por ejemplo: `.\INICIAR_BACKEND.cmd`.
5. Alternativa manual frontend: entra a `frontend-angular`, ejecuta `npm.cmd install` y `npm.cmd start`.
6. Alternativa manual backend: entra a `backend-aspnetcore` y ejecuta `dotnet run --urls http://localhost:5077`.

## Endpoints de la API (Postman)
Base URL: `http://localhost:5077` (el backend debe estar iniciado).
| Método | Ruta | Uso | Respuesta esperada |
|---|---|---|---|
| GET | `/api/cursos` | Consultar lista | 200 OK |
| GET | `/api/cursos/1` | Consultar por id | 200 OK |
| POST | `/api/cursos` | Registrar | 201 Created |
| PUT | `/api/cursos/4` | Modificar | 204 No Content |
| DELETE | `/api/cursos/4` | Eliminar | 204 No Content |

### Secuencia obligatoria de pruebas
1. `GET http://localhost:5077/api/cursos` → tres cursos iniciales, status 200.
2. `GET http://localhost:5077/api/cursos/1` → curso Conducción básica, status 200.
3. `POST http://localhost:5077/api/cursos`, pestaña Body → raw → JSON:
```json
{ "nombre": "Conducción nocturna", "docente": "Gabriela Paredes", "activo": true }
```
   Esperado: 201 Created, objeto con id 4 (si la API se inició desde cero).
4. `PUT http://localhost:5077/api/cursos/4`, Body raw JSON:
```json
{ "nombre": "Conducción nocturna avanzada", "docente": "Gabriela Paredes", "activo": false }
```
   Esperado: 204 No Content. Confírmalo con `GET /api/cursos/4`.
5. `DELETE http://localhost:5077/api/cursos/4` → 204 No Content. Confirma con `GET /api/cursos/4` → 404 Not Found.

En las peticiones POST y PUT, Postman debe enviar el encabezado `Content-Type: application/json` (se configura automáticamente si se selecciona raw → JSON). **Nota:** GET/PUT/DELETE con un id inexistente retornan 404; un modelo inválido retorna 400.

También se incluye `DriveAcademy_Postman_Collection.json`, que puedes importar directamente a Postman.

## Propuesta de estructura del PDF de entrega
**Portada:** Institución, carrera, asignatura, paralelo, título, integrantes, fecha y docente.

**Introducción:** Explica la utilidad de gestionar cursos de conducción; agrega los enlaces reales de GitHub de frontend y backend cuando los publiques (no inventar URLs).

**Frontend:** Documenta los cuatro componentes: `EncabezadoComponent`, `ListaCursosComponent`, `FormularioCursoComponent` y `PieComponent`, más `App` como coordinador y `CursoService` con lista local. Explica interpolación `{{ curso.nombre }}`, `*ngFor` para filas, `*ngIf` para estados vacíos y mensajes, `(click)` para botones y `[(ngModel)]` para el formulario. Explica estilos Bootstrap + CSS.

**Backend:** Describe la entidad `Curso`, los cinco métodos de `CursoService`, la inyección de dependencias en `Program.cs` (`AddSingleton<CursoService>()`) y el uso de `CursosController` con `[HttpGet]`, `[HttpPost]`, `[HttpPut]`, `[HttpDelete]`.

**Evidencias:** Captura (1) panel Angular, (2) formulario de creación, (3) curso editado, (4) eliminación, (5) carpetas y código, (6) consola API iniciada y (7–11) cada prueba Postman con método, URL, body y respuesta visibles. Toma capturas reales; no se proporcionan imágenes ficticias.

**Conclusión propuesta:** «El proyecto permitió integrar los conocimientos del primer parcial mediante una interfaz Angular organizada por componentes y una API ASP.NET Core estructurada en modelo, servicio y controlador. Se practicaron formularios, directivas, Bootstrap, inyección de dependencias y operaciones CRUD, así como las pruebas HTTP con Postman. La separación entre frontend y backend facilitó comprender las responsabilidades de cada capa y constituye una base para una futura integración mediante HttpClient y una base de datos».

## Trabajo colaborativo y sustentación
Si trabajan en pareja, registren su contribución real en GitHub; cualquiera debe poder explicar todo el sistema. Preguntas frecuentes: ¿qué hace un componente?, ¿para qué sirve `ngModel`?, ¿qué función tiene el servicio?, ¿por qué se usa inyección de dependencias?, ¿qué diferencia hay entre GET/POST/PUT/DELETE?, ¿por qué la lista se reinicia al cerrar la API?, ¿por qué Angular y Postman muestran listas diferentes?

## Verificación técnica
El código está preparado para Angular 22 y ASP.NET Core .NET 8. En este entorno no se completó la instalación de dependencias de Angular y no está disponible el SDK .NET, por lo que la compilación de ambos proyectos aún debe verificarse en Windows.

## Publicación en GitHub
Crea dos repositorios, uno para `frontend-angular` y otro para `backend-aspnetcore`. No subas `node_modules`, `bin`, `obj` ni `.angular`. Reemplaza en tu PDF los espacios de URL por enlaces reales a ambos repositorios.
