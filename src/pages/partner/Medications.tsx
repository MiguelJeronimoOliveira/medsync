
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pill, Search, FileText } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

type Medication = {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
};

const PartnerMedications = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMedication, setSelectedMedication] = useState<Medication | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  // Dados de exemplo
  const medications: Medication[] = [
    {
      id: "1",
      name: "Dipirona 500mg",
      category: "Analgésico",
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      description: "Medicamento analgésico e antitérmico para alívio de dores e febre."
    },
    {
      id: "2",
      name: "Omeprazol 20mg",
      category: "Antiácido",
      image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      description: "Inibidor de bomba de prótons, indicado para tratamento de úlceras e refluxo."
    },
    {
      id: "3",
      name: "Amoxicilina 500mg",
      category: "Antibiótico",
      image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      description: "Antibiótico de amplo espectro para tratamento de infecções bacterianas."
    },
    {
      id: "4",
      name: "Losartana 50mg",
      category: "Anti-hipertensivo",
      image: "https://images.unsplash.com/photo-1550572017-edd951b55104?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      description: "Medicamento para controle da pressão arterial."
    },
    {
      id: "5",
      name: "Metformina 850mg",
      category: "Antidiabético",
      image: "https://images.unsplash.com/photo-1576602976047-174e57a47881?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      description: "Medicamento para controle da glicemia em pacientes com diabetes tipo 2."
    },
    {
      id: "6",
      name: "Atenolol 50mg",
      category: "Beta-bloqueador",
      image: "https://images.unsplash.com/photo-1558956397-7f6aea7aaab4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      description: "Beta-bloqueador para tratamento de hipertensão e angina."
    }
  ];

  const filteredMedications = medications.filter(med =>
    med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    med.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    med.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewDetails = (medication: Medication) => {
    setSelectedMedication(medication);
    setIsDetailsOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Pill className="h-6 w-6 mr-2 text-primary" />
              <h1 className="text-2xl font-bold">Catálogo de Medicamentos</h1>
            </div>
            <Link to="/farmacia/estoque">
              <Button variant="outline">
                Gerenciar Estoque
              </Button>
            </Link>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center w-full max-w-md">
              <Input
                placeholder="Buscar medicamento..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="mr-2"
              />
              <Button variant="outline">
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Medicamentos Disponíveis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredMedications.map((medication) => (
                  <Card key={medication.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                    <div className="aspect-square overflow-hidden bg-gray-100">
                      <img
                        src={medication.image}
                        alt={medication.name}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-lg mb-1">{medication.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{medication.category}</p>
                      <p className="text-sm line-clamp-3 mb-3">{medication.description}</p>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full"
                        onClick={() => handleViewDetails(medication)}
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        Ver Detalhes
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {filteredMedications.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">Nenhum medicamento encontrado</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Medication Details Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="sm:max-w-md">
          {selectedMedication && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedMedication.name}</DialogTitle>
                <DialogDescription>
                  Categoria: {selectedMedication.category}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="aspect-video rounded-md overflow-hidden">
                  <img 
                    src={selectedMedication.image} 
                    alt={selectedMedication.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium">Descrição</h4>
                  <p>{selectedMedication.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-sm">Código</h4>
                    <p className="text-sm">MED-{selectedMedication.id}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">Estoque</h4>
                    <p className="text-sm">87 unidades</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">Preço</h4>
                    <p className="text-sm">R$ 15,90</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">Fabricante</h4>
                    <p className="text-sm">Farmacêutica Brasil</p>
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <Button onClick={() => setIsDetailsOpen(false)}>
                  Fechar
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PartnerMedications;
