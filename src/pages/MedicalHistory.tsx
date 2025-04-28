import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FileText, Calendar, User } from "lucide-react";

// Mock de dados do histórico médico
const mockMedicalHistory = [
  {
    id: 1,
    type: "Consulta",
    description: "Checkup anual",
    doctor: "Dra. Maria Silva",
    specialty: "Clínico Geral",
    date: "2024-02-15",
    notes: "Paciente em bom estado geral. Exames de rotina solicitados.",
  },
  {
    id: 2,
    type: "Exame",
    description: "Hemograma Completo",
    doctor: "Dr. Carlos Santos",
    specialty: "Hematologia",
    date: "2024-02-10",
    notes: "Resultados dentro dos padrões de normalidade.",
  },
];

const MedicalHistory = () => {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("pt-BR");
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Histórico Médico</h1>
          <p className="text-gray-600">
            Acompanhe seu histórico de consultas e exames
          </p>
        </div>

        <div className="grid gap-6">
          {mockMedicalHistory.map((record) => (
            <Card
              key={record.id}
              className="hover:border-primary/20 transition-colors animate-fade-in"
            >
              <CardHeader>
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  <div>
                    <CardTitle className="text-lg">{record.type}</CardTitle>
                    <CardDescription>{record.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{formatDate(record.date)}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <User className="w-4 h-4 mr-2" />
                    <span>
                      {record.doctor} - {record.specialty}
                    </span>
                  </div>
                  <div className="mt-2">
                    <p className="text-sm text-gray-600">{record.notes}</p>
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

export default MedicalHistory;