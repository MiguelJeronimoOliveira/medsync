
import { useState } from "react";
import { FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const Prescriptions = () => {
  const [prescriptions] = useState([
    {
      id: 1,
      title: "Prescrição - Antibiótico",
      doctor: "Dr. Michael Chen",
      date: "15/04/2024",
      description: "Amoxicilina 500mg - 3x ao dia por 7 dias",
    },
    {
      id: 2,
      title: "Prescrição - Anti-inflamatório",
      doctor: "Dra. Sarah Wilson",
      date: "10/04/2024",
      description: "Ibuprofeno 600mg - 2x ao dia por 5 dias",
    },
  ]);

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6 animate-fade-in">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-gray-900 flex items-center">
              <FileText className="w-6 h-6 mr-2 text-primary" />
              Receitas Médicas
            </h1>
          </div>

          <div className="space-y-4">
            {prescriptions.map((prescription) => (
              <div
                key={prescription.id}
                className="border border-gray-100 rounded-lg p-4 hover:border-primary/20 transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium text-gray-900">{prescription.title}</h3>
                    <p className="text-sm text-gray-600">{prescription.doctor}</p>
                    <p className="text-sm text-gray-600 mt-1">{prescription.date}</p>
                    <p className="text-sm text-gray-700 mt-2">{prescription.description}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prescriptions;
