using DriveAcademy.Api.Models;
namespace DriveAcademy.Api.Services;

public class CursoService
{
    private readonly List<Curso> _cursos = new()
    {
        new Curso { Id = 1, Nombre = "Conducción básica", Docente = "Andrea Morales", Activo = true },
        new Curso { Id = 2, Nombre = "Conducción intermedia", Docente = "Carlos Vera", Activo = true },
        new Curso { Id = 3, Nombre = "Seguridad vial", Docente = "María Zambrano", Activo = false }
    };
    private int _siguienteId = 4;
    // La copia evita que los controladores alteren directamente la lista del servicio.
    private static Curso Copiar(Curso curso) => new()
    { Id = curso.Id, Nombre = curso.Nombre, Docente = curso.Docente, Activo = curso.Activo };

    public List<Curso> ObtenerTodos() => _cursos.Select(Copiar).ToList();
    public Curso? ObtenerPorId(int id)
    {
        var curso = _cursos.FirstOrDefault(c => c.Id == id);
        return curso is null ? null : Copiar(curso);
    }
    public Curso Agregar(Curso entrada)
    {
        var curso = Copiar(entrada);
        curso.Id = _siguienteId++;
        _cursos.Add(curso);
        return Copiar(curso);
    }
    public bool Actualizar(int id, Curso entrada)
    {
        var indice = _cursos.FindIndex(c => c.Id == id);
        if (indice < 0) return false;
        var actualizado = Copiar(entrada);
        actualizado.Id = id;
        _cursos[indice] = actualizado;
        return true;
    }
    public bool Eliminar(int id)
    {
        var curso = _cursos.FirstOrDefault(c => c.Id == id);
        return curso is not null && _cursos.Remove(curso);
    }
}
