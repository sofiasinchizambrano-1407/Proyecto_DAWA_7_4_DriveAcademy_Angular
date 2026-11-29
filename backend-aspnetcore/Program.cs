using DriveAcademy.Api.Services;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
// Singleton: los cursos permanecen en memoria entre solicitudes mientras la API está encendida.
builder.Services.AddSingleton<CursoService>();

var app = builder.Build();
app.MapControllers();
app.MapGet("/", () => Results.Ok(new { aplicacion = "DriveAcademy API", ruta = "/api/cursos" }));
app.Run();
