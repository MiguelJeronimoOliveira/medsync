
import { useState, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Plus, Search, CheckCircle, XCircle, Video, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";

const DoctorSchedule = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  // Dados de exemplo
  const [appointments, setAppointments] = useState([
    { id: 1, date: "24/04/2024", time: "09:00", patient: "Maria Silva", type: "presencial", reason: "Consulta de rotina", status: "scheduled" },
    { id: 2, date: "24/04/2024", time: "10:30", patient: "João Santos", type: "online", reason: "Revisão de exames", status: "scheduled" },
    { id: 3, date: "24/04/2024", time: "14:00", patient: "Pedro Oliveira", type: "presencial", reason: "Dor de cabeça", status: "completed" },
    { id: 4, date: "25/04/2024", time: "08:30", patient: "Ana Costa", type: "presencial", reason: "Renovação de receita", status: "scheduled" },
    { id: 5, date: "25/04/2024", time: "16:00", patient: "Carlos Mendes", type: "online", reason: "Resultados de exames", status: "cancelled" },
  ]);

  useEffect(() => {
    // Verificar se está voltando de uma consulta finalizada
    if (location.state?.consultationCompleted) {
      toast({
        title: "Consulta Finalizada",
        description: `A consulta de ${location.state.patientName} foi registrada com sucesso no histórico.`,
      });

      // Atualizar o status da consulta correspondente para "completed"
      // Este é um exemplo simples, em um app real você buscaria pelo ID exato
      setAppointments(prev => 
        prev.map(apt => 
          apt.patient === location.state.patientName && apt.status === "scheduled" 
            ? { ...apt, status: "completed" } 
            : apt
        )
      );
      
      // Limpar o state para evitar que o toast apareça novamente em refresh
      window.history.replaceState({}, document.title);
    }
  }, [location, toast]);

  const handleNewAppointment = () => {
    toast({
      title: "Nova Consulta",
      description: "Formulário de agendamento aberto.",
    });
  };

  const handleStartAppointment = (appointmentId: number) => {
    // Encontrar a consulta pelo ID
    const appointment = appointments.find(apt => apt.id === appointmentId);
    
    if (appointment) {
      // Navegar para a página de consulta
      navigate("/medico/consulta", { 
        state: { appointmentData: appointment }
      });
      
      toast({
        title: "Consulta Iniciada",
        description: `A consulta de ${appointment.patient} foi iniciada.`,
      });
    }
  };

  const handleCancelAppointment = (appointmentId: number) => {
    // Atualizar o estado da consulta para cancelada
    setAppointments(prev => 
      prev.map(apt => 
        apt.id === appointmentId 
          ? { ...apt, status: "cancelled" } 
          : apt
      )
    );
    
    toast({
      title: "Consulta Cancelada",
      description: `A consulta #${appointmentId} foi cancelada.`,
    });
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "scheduled":
        return "Agendada";
      case "completed":
        return "Concluída";
      case "cancelled":
        return "Cancelada";
      default:
        return "";
    }
  };

  // Filtrar consultas com base no termo de pesquisa e data
  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = appointment.patient.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDate = dateFilter ? appointment.date === dateFilter : true;
    return matchesSearch && matchesDate;
  });

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Calendar className="h-6 w-6 mr-2 text-primary" />
            <h1 className="text-2xl font-bold">Agenda de Consultas</h1>
          </div>
          <Button onClick={handleNewAppointment}>
            <Plus className="h-4 w-4 mr-2" />
            Nova Consulta
          </Button>
        </div>

        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center w-full max-w-md">
            <Input
              placeholder="Buscar paciente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="mr-2"
            />
            <Button variant="outline">
              <Search className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              <Input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-40"
              />
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Consultas</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Hora</TableHead>
                  <TableHead>Paciente</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Motivo</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAppointments.length > 0 ? (
                  filteredAppointments.map((appointment) => (
                    <TableRow key={appointment.id}>
                      <TableCell>#{appointment.id}</TableCell>
                      <TableCell>{appointment.date}</TableCell>
                      <TableCell>{appointment.time}</TableCell>
                      <TableCell>{appointment.patient}</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          appointment.type === "presencial" 
                            ? "bg-purple-100 text-purple-800" 
                            : "bg-cyan-100 text-cyan-800"
                        }`}>
                          {appointment.type === "presencial" ? "Presencial" : "Online"}
                        </span>
                      </TableCell>
                      <TableCell>{appointment.reason}</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadgeClass(appointment.status)}`}>
                          {getStatusLabel(appointment.status)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          {appointment.status === "scheduled" && (
                            <>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleStartAppointment(appointment.id)}
                              >
                                {appointment.type === "online" ? (
                                  <Video className="h-4 w-4 text-blue-600" />
                                ) : (
                                  <CheckCircle className="h-4 w-4 text-green-600" />
                                )}
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleCancelAppointment(appointment.id)}
                              >
                                <XCircle className="h-4 w-4 text-red-600" />
                              </Button>
                            </>
                          )}
                          {appointment.status === "completed" && (
                            <span className="flex items-center text-xs text-green-600">
                              <CheckCircle2 className="h-4 w-4 mr-1" />
                              Registrada
                            </span>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                      Nenhuma consulta encontrada com os filtros atuais
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DoctorSchedule;
