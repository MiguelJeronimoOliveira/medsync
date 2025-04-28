import { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Plus, User } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { ptBR } from 'date-fns/locale';

const mockAppointments = [
  {
    id: 1,
    doctor: "Dra. Maria Silva",
    specialty: "Cardiologia",
    date: "2024-03-20",
    time: "14:30",
    location: "Consultório 302",
    status: "scheduled",
  },
  {
    id: 2,
    doctor: "Dr. João Santos",
    specialty: "Dermatologia",
    date: "2024-03-25",
    time: "10:00",
    location: "Consultório 105",
    status: "scheduled",
  },
];

const Appointments = () => {
  const location = useLocation();
  const { toast } = useToast();
  const [appointments, setAppointments] = useState(mockAppointments);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    location.state?.selectedDate || undefined
  );
  const [selectedTime, setSelectedTime] = useState<string>(
    location.state?.selectedTime || ""
  );
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [isRescheduling, setIsRescheduling] = useState(false);
  const [reschedulingAppointment, setReschedulingAppointment] = useState<any>(null);

  const timeSlots = [
    "08:00", "09:00", "10:00", "11:00",
    "14:00", "15:00", "16:00", "17:00"
  ];

  const doctors = [
    { id: 1, name: "Dra. Maria Silva", specialty: "Cardiologia" },
    { id: 2, name: "Dr. João Santos", specialty: "Dermatologia" },
    { id: 3, name: "Dra. Ana Oliveira", specialty: "Clínica Geral" },
  ];

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("pt-BR");
  };

  const handleAddAppointment = () => {
    if (selectedDate && selectedTime && selectedDoctor) {
      const newAppointment = {
        id: appointments.length + 1,
        doctor: selectedDoctor,
        specialty: doctors.find(d => d.name === selectedDoctor)?.specialty || "",
        date: selectedDate.toISOString().split('T')[0],
        time: selectedTime,
        location: "Consultório " + (Math.floor(Math.random() * 400) + 100),
        status: "scheduled",
      };

      setAppointments([...appointments, newAppointment]);
      toast({
        title: "Consulta Agendada",
        description: `Consulta marcada com ${selectedDoctor} para ${selectedDate.toLocaleDateString('pt-BR')} às ${selectedTime}`,
      });
      setSelectedDate(undefined);
      setSelectedTime("");
      setSelectedDoctor("");
    }
  };

  const handleReschedule = (appointment: any) => {
    setReschedulingAppointment(appointment);
    setIsRescheduling(true);
  };

  const confirmReschedule = () => {
    if (selectedDate && selectedTime && reschedulingAppointment) {
      const updatedAppointments = appointments.map(app => {
        if (app.id === reschedulingAppointment.id) {
          return {
            ...app,
            date: selectedDate.toISOString().split('T')[0],
            time: selectedTime,
          };
        }
        return app;
      });

      setAppointments(updatedAppointments);
      toast({
        title: "Consulta Remarcada",
        description: `Consulta remarcada para ${selectedDate.toLocaleDateString('pt-BR')} às ${selectedTime}`,
      });
      setIsRescheduling(false);
      setReschedulingAppointment(null);
      setSelectedDate(undefined);
      setSelectedTime("");
    }
  };

  const handleCancel = (appointmentId: number) => {
    const updatedAppointments = appointments.filter(app => app.id !== appointmentId);
    setAppointments(updatedAppointments);
    toast({
      title: "Consulta Cancelada",
      description: "A consulta foi cancelada com sucesso",
      variant: "destructive",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Minhas Consultas
            </h1>
            <p className="text-gray-600">
              Gerencie suas consultas e agendamentos
            </p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="animate-fade-in">
                <Plus className="mr-2" />
                Nova Consulta
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Agendar Nova Consulta</DialogTitle>
                <DialogDescription>
                  Selecione a data, horário e médico para sua consulta
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-4">
                <CalendarComponent
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  locale={ptBR}
                  className="rounded-md border w-full"
                />
                <Select onValueChange={setSelectedTime}>
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Selecione um horário" />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time} className="hover:bg-gray-100">
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select onValueChange={setSelectedDoctor}>
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Selecione um médico" />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    {doctors.map((doctor) => (
                      <SelectItem key={doctor.id} value={doctor.name} className="hover:bg-gray-100">
                        {doctor.name} - {doctor.specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button 
                  onClick={handleAddAppointment}
                  disabled={!selectedDate || !selectedTime || !selectedDoctor}
                >
                  Confirmar Agendamento
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-6">
          {appointments.map((appointment) => (
            <Card
              key={appointment.id}
              className="hover:border-primary/20 transition-colors animate-fade-in"
            >
              <CardHeader>
                <CardTitle className="text-lg">
                  Consulta - {appointment.specialty}
                </CardTitle>
                <CardDescription>
                  Com {appointment.doctor}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{formatDate(appointment.date)}</span>
                    <Clock className="w-4 h-4 ml-4 mr-2" />
                    <span>{appointment.time}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{appointment.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <User className="w-4 h-4 mr-2" />
                    <span>{appointment.doctor}</span>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Dialog open={isRescheduling} onOpenChange={setIsRescheduling}>
                      <DialogTrigger asChild>
                        <Button 
                          variant="outline"
                          onClick={() => handleReschedule(appointment)}
                        >
                          Remarcar
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Remarcar Consulta</DialogTitle>
                          <DialogDescription>
                            Escolha uma nova data e horário para sua consulta
                          </DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col gap-4">
                          <CalendarComponent
                            mode="single"
                            selected={selectedDate}
                            onSelect={setSelectedDate}
                            locale={ptBR}
                            className="rounded-md border w-full"
                          />
                          <Select onValueChange={setSelectedTime}>
                            <SelectTrigger className="bg-white">
                              <SelectValue placeholder="Selecione um horário" />
                            </SelectTrigger>
                            <SelectContent className="bg-white">
                              {timeSlots.map((time) => (
                                <SelectItem key={time} value={time} className="hover:bg-gray-100">
                                  {time}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Button 
                            onClick={confirmReschedule}
                            disabled={!selectedDate || !selectedTime}
                          >
                            Confirmar Remarcação
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Button 
                      variant="destructive"
                      onClick={() => handleCancel(appointment.id)}
                    >
                      Cancelar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Appointments;
