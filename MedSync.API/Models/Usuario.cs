namespace MedSync.API.Models
{
    public class Usuario
    { 
        public int Id { get; set; }
        public string NomeCompleto { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string SenhaHash { get; set; } = string.Empty;
        public TipoUsuario Tipo { get; set; }
        public DateTime DataCriacao { get; set; } = DateTime.Now;
    }
}