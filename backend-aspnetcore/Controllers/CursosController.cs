using DriveAcademy.Api.Models;
using DriveAcademy.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace DriveAcademy.Api.Controllers;

[ApiController]
[Route("api/cursos")]
public class CursosController : ControllerBase
{
    private readonly CursoService _servicio;
    public CursosController(CursoService servicio) { _servicio = servicio; }

    [HttpGet]
    public ActionResult<List<Curso>> ObtenerTodos() => Ok(_servicio.ObtenerTodos());

    [HttpGet("{id:int}")]
    public ActionResult<Curso> ObtenerPorId(int id)
    {
        var curso = _servicio.ObtenerPorId(id);
        return curso is null ? NotFound(new { mensaje = "Curso no encontrado" }) : Ok(curso);
    }

    [HttpPost]
    public ActionResult<Curso> Crear([FromBody] Curso curso)
    {
        var creado = _servicio.Agregar(curso);
        return CreatedAtAction(nameof(ObtenerPorId), new { id = creado.Id }, creado);
    }

    [HttpPut("{id:int}")]
    public IActionResult Actualizar(int id, [FromBody] Curso curso)
    {
        return _servicio.Actualizar(id, curso) ? NoContent() : NotFound(new { mensaje = "Curso no encontrado" });
    }

    [HttpDelete("{id:int}")]
    public IActionResult Eliminar(int id)
    {
        return _servicio.Eliminar(id) ? NoContent() : NotFound(new { mensaje = "Curso no encontrado" });
    }
}
