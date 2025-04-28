
import { Link } from "react-router-dom";
import { ChevronRight, Clock, ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Appointment {
  id: string;
  patient: string;
  time: string;
  type: string;
  status: string;
}

interface AppointmentsListProps {
  appointments: Appointment[];
}

const AppointmentsList = ({ appointments }: AppointmentsListProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Próximas Consultas</CardTitle>
        <CardDescription>
          Agenda para hoje
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {appointments.map((appointment) => (
            <div 
              key={appointment.id} 
              className="flex items-center p-3 rounded-lg border hover:bg-gray-50 transition-colors"
            >
              <div className="bg-primary/10 rounded-full p-2 mr-4">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium">{appointment.patient}</h4>
                <p className="text-sm text-muted-foreground">{appointment.type}</p>
              </div>
              <div className="text-sm font-medium">
                {appointment.time}
              </div>
              <ChevronRight className="h-5 w-5 ml-2 text-muted-foreground" />
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter className="border-t pt-4 flex justify-between">
        <p className="text-sm text-muted-foreground">
          Total: {appointments.length} consultas hoje
        </p>
        <Link to="/medico/agendamento">
          <Button variant="ghost" size="sm">
            Ver agenda completa
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default AppointmentsList;
