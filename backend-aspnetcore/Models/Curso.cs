using System.ComponentModel.DataAnnotations;
namespace DriveAcademy.Api.Models;

public class Curso
{
    public int Id { get; set; }
    [Required, MinLength(3)]
    public string Nombre { get; set; } = string.Empty;
    [Required, MinLength(3)]
    public string Docente { get; set; } = string.Empty;
    public bool Activo { get; set; }
}
