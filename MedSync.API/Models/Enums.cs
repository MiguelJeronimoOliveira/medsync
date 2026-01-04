namespace MedSync.API.Models 
{
    public enum TipoUsuario
    {
        Paciente = 0,
        Medico = 1,
        Farmacia = 2
    }

    public enum StatusConsulta
    {
        Agendada = 0,
        Concluida = 1,
        Cancelada = 2
    }
}