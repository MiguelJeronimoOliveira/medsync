
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, Utensils, Pill } from "lucide-react";
import { Button } from "./ui/button";
import { useToast } from "@/components/ui/use-toast";

interface Medication {
  name: string;
  dosage: string;
  frequency: string;
  time: string;
}

interface Diet {
  meal: string;
  time: string;
  description: string;
}

// Dados mockados
const medications: Medication[] = [
  {
    name: "Paracetamol",
    dosage: "500mg",
    frequency: "A cada 6 horas",
    time: "08:00, 14:00, 20:00",
  },
  {
    name: "Omeprazol",
    dosage: "20mg",
    frequency: "1x ao dia",
    time: "07:00",
  },
];

const diet: Diet[] = [
  {
    meal: "Café da manhã",
    time: "07:30",
    description: "Aveia com frutas, pão integral com queijo branco",
  },
  {
    meal: "Almoço",
    time: "12:30",
    description: "Salada, arroz integral, frango grelhado, legumes",
  },
];

const TreatmentSection = () => {
  const { toast } = useToast();

  const handleSetReminder = (type: "medication" | "diet", name: string, time: string) => {
    toast({
      title: "Lembrete configurado",
      description: `Você receberá uma notificação para ${type === "medication" ? "tomar " + name : name} às ${time}.`,
    });
  };

  return (
    <div className="grid gap-6 mt-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Pill className="w-5 h-5 text-primary" />
            <CardTitle className="text-lg">Medicações</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {medications.map((med, index) => (
              <div
                key={index}
                className="border rounded-lg p-4 hover:border-primary/20 transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium">{med.name}</h4>
                    <p className="text-sm text-gray-600">{med.dosage}</p>
                    <p className="text-sm text-gray-600">{med.frequency}</p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleSetReminder("medication", med.name, med.time.split(", ")[0])}
                  >
                    <Bell className="w-4 h-4 mr-2" />
                    Lembrete
                  </Button>
                </div>
                <div className="mt-2 text-sm text-gray-600">
                  Horários: {med.time}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Utensils className="w-5 h-5 text-primary" />
            <CardTitle className="text-lg">Dieta Personalizada</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {diet.map((meal, index) => (
              <div
                key={index}
                className="border rounded-lg p-4 hover:border-primary/20 transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium">{meal.meal}</h4>
                    <p className="text-sm text-gray-600">Horário: {meal.time}</p>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleSetReminder("diet", meal.meal, meal.time)}
                  >
                    <Bell className="w-4 h-4 mr-2" />
                    Lembrete
                  </Button>
                </div>
                <p className="mt-2 text-sm text-gray-600">{meal.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TreatmentSection;
