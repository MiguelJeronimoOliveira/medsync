
import { Link } from "react-router-dom";
import { Pill } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Prescription {
  id: string;
  patient: string;
  medication: string;
  date: string;
  status: string;
}

interface PendingPrescriptionsProps {
  prescriptions: Prescription[];
}

const PendingPrescriptions = ({ prescriptions }: PendingPrescriptionsProps) => {
  const { toast } = useToast();

  const handleReviewPrescription = (patient: string, medication: string) => {
    toast({
      title: "Revisando Receita",
      description: `Você está revisando a receita de ${medication} para ${patient}.`,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Receitas Pendentes</CardTitle>
        <CardDescription>
          Aguardando sua aprovação
        </CardDescription>
      </CardHeader>
      <CardContent>
        {prescriptions.length > 0 ? (
          <div className="space-y-4">
            {prescriptions.map((prescription) => (
              <div 
                key={prescription.id} 
                className="flex items-center p-3 rounded-lg border hover:bg-gray-50 transition-colors"
              >
                <div className="bg-yellow-100 rounded-full p-2 mr-4">
                  <Pill className="h-5 w-5 text-yellow-700" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">{prescription.patient}</h4>
                  <p className="text-sm text-muted-foreground">{prescription.medication}</p>
                </div>
                <div className="flex">
                  <Link to="/medico/receitas">
                    <Button 
                      size="sm"
                      onClick={() => handleReviewPrescription(prescription.patient, prescription.medication)}
                    >
                      Revisar
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-32">
            <p className="text-muted-foreground">Nenhuma receita pendente</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PendingPrescriptions;
