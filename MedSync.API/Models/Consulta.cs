namespace MedSync.API.Models
{
    public class Consulta
    {
        public int Id { get; set; }

        public int PacienteId { get; set; }
        public Usuario? Paciente { get; set; }

        public int MedicoId { get; set; }
        public Usuario? Medico { get; set; }

        public DateTime DataHora { get; set; }
        public StatusConsulta Status { get; set; }

        public string? ObservacoesPosOperatorio { get; set; }
    }
}