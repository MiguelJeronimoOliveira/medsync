
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Bell,
  Calendar,
  Pill,
  Clock,
  AlarmCheck,
  Users,
  Utensils,
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";

interface Treatment {
  id: number;
  name: string;
  type: "medication" | "appointment" | "diet";
  description: string;
  schedule: string;
  doctor?: string;
  hasReminder: boolean;
}

const Treatments = () => {
  const { toast } = useToast();
  const [treatments] = useState<Treatment[]>([
    {
      id: 1,
      name: "Paracetamol",
      type: "medication",
      description: "500mg - 1 comprimido",
      schedule: "8h, 14h, 20h",
      hasReminder: true,
    },
    {
      id: 2,
      name: "Consulta de Retorno",
      type: "appointment",
      description: "Avaliação do tratamento",
      schedule: "15/04/2024 - 14:30",
      doctor: "Dra. Maria Silva",
      hasReminder: false,
    },
    {
      id: 3,
      name: "Dieta Low Carb",
      type: "diet",
      description: "Restrição de carboidratos",
      schedule: "Café da manhã, Almoço, Jantar",
      hasReminder: true,
    },
  ]);

  const handleSetReminder = (treatmentId: number) => {
    toast({
      title: "Lembrete configurado",
      description: "Você receberá notificações sobre este tratamento.",
    });
  };

  const getIcon = (type: Treatment["type"]) => {
    switch (type) {
      case "medication":
        return <Pill className="w-5 h-5 text-primary" />;
      case "appointment":
        return <Users className="w-5 h-5 text-primary" />;
      case "diet":
        return <Utensils className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Meus Tratamentos</h1>
          <p className="mt-2 text-gray-600">
            Acompanhe seus medicamentos, consultas e dietas
          </p>
        </div>

        <div className="grid gap-6">
          {treatments.map((treatment) => (
            <Card
              key={treatment.id}
              className="hover:border-primary/20 transition-colors"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getIcon(treatment.type)}
                    <CardTitle className="text-lg">{treatment.name}</CardTitle>
                  </div>
                  <Button
                    variant={treatment.hasReminder ? "secondary" : "outline"}
                    size="sm"
                    onClick={() => handleSetReminder(treatment.id)}
                  >
                    {treatment.hasReminder ? (
                      <AlarmCheck className="w-4 h-4 mr-2" />
                    ) : (
                      <Bell className="w-4 h-4 mr-2" />
                    )}
                    {treatment.hasReminder ? "Configurado" : "Definir Lembrete"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">{treatment.description}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="w-4 h-4 mr-1" />
                      {treatment.schedule}
                    </div>
                    {treatment.doctor && (
                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="w-4 h-4 mr-1" />
                        {treatment.doctor}
                      </div>
                    )}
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

export default Treatments;
