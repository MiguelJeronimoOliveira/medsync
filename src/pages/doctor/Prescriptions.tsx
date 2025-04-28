
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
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
import { FileText, Eye, Send } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

type Prescription = {
  id: string;
  patient: string;
  doctor: string;
  medications: string;
  date: string;
  status: "approved" | "pending" | "review";
};

const DoctorPrescriptions = () => {
  const { toast } = useToast();
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [isViewPrescriptionDialogOpen, setIsViewPrescriptionDialogOpen] = useState(false);
  const [isCreatePrescriptionDialogOpen, setIsCreatePrescriptionDialogOpen] = useState(false);
  const [isResponseDialogOpen, setIsResponseDialogOpen] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");

  // Dados de exemplo
  const prescriptions: Prescription[] = [
    {
      id: "1",
      patient: "Ana Oliveira",
      doctor: "Dr. Roberto Martins",
      medications: "Dipirona 500mg, Ibuprofeno 600mg",
      date: "24/04/2024",
      status: "approved"
    },
    {
      id: "2",
      patient: "Carlos Mendes",
      doctor: "Dra. Lúcia Silva",
      medications: "Amoxicilina 500mg",
      date: "23/04/2024",
      status: "pending"
    },
    {
      id: "3",
      patient: "Mariana Costa",
      doctor: "Dr. Paulo Souza",
      medications: "Omeprazol 20mg, Paracetamol 750mg",
      date: "22/04/2024",
      status: "review"
    }
  ];

  // Funções para lidar com ações de prescrições
  const handleViewPrescription = (prescription: Prescription) => {
    setSelectedPrescription(prescription);
    setIsViewPrescriptionDialogOpen(true);
  };

  const handleCreatePrescription = () => {
    setIsCreatePrescriptionDialogOpen(true);
  };

  const confirmCreatePrescription = () => {
    toast({
      title: "Prescrição criada",
      description: "A nova prescrição foi criada com sucesso e enviada para análise.",
    });
    setIsCreatePrescriptionDialogOpen(false);
  };

  const handleRespondToQuery = (prescription: Prescription) => {
    setSelectedPrescription(prescription);
    setResponseMessage("");
    setIsResponseDialogOpen(true);
  };

  const confirmResponse = () => {
    if (!responseMessage) {
      toast({
        title: "Mensagem vazia",
        description: "Por favor, insira uma resposta antes de enviar.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Resposta enviada",
      description: "Sua resposta foi enviada com sucesso.",
    });
    setIsResponseDialogOpen(false);
    setSelectedPrescription(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Minhas Prescrições</h2>
            <Button onClick={handleCreatePrescription}>
              <FileText className="mr-2 h-4 w-4" />
              Nova Prescrição
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Prescrições Médicas</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Paciente</TableHead>
                    <TableHead>Medicamentos</TableHead>
                    <TableHead>Data</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {prescriptions.map((prescription) => (
                    <TableRow key={prescription.id}>
                      <TableCell>{prescription.patient}</TableCell>
                      <TableCell>{prescription.medications}</TableCell>
                      <TableCell>{prescription.date}</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          prescription.status === "approved" 
                            ? "bg-green-100 text-green-800" 
                            : prescription.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-blue-100 text-blue-800"
                        }`}>
                          {prescription.status === "approved" 
                            ? "Aprovada" 
                            : prescription.status === "pending" 
                            ? "Pendente" 
                            : "Em análise"}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewPrescription(prescription)}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            Visualizar
                          </Button>
                          {prescription.status === "review" && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleRespondToQuery(prescription)}
                            >
                              <Send className="h-4 w-4 mr-1" />
                              Responder
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Dialogs */}
      {/* Dialog para Visualizar Prescrição */}
      <Dialog open={isViewPrescriptionDialogOpen} onOpenChange={setIsViewPrescriptionDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Detalhes da Prescrição</DialogTitle>
            <DialogDescription>
              Prescrição do paciente {selectedPrescription?.patient}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="font-bold">Paciente:</Label>
              <p>{selectedPrescription?.patient}</p>
            </div>
            <div>
              <Label className="font-bold">Data:</Label>
              <p>{selectedPrescription?.date}</p>
            </div>
            <div>
              <Label className="font-bold">Medicamentos:</Label>
              <p>{selectedPrescription?.medications}</p>
            </div>
            <div>
              <Label className="font-bold">Status:</Label>
              <p className="capitalize">{selectedPrescription?.status === "approved" 
                ? "Aprovada" 
                : selectedPrescription?.status === "pending" 
                ? "Pendente" 
                : "Em análise"}</p>
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => setIsViewPrescriptionDialogOpen(false)}>Fechar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog para Criar Prescrição */}
      <Dialog open={isCreatePrescriptionDialogOpen} onOpenChange={setIsCreatePrescriptionDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Nova Prescrição</DialogTitle>
            <DialogDescription>
              Crie uma nova prescrição médica
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="patient">Paciente</Label>
              <select id="patient" className="w-full rounded-md border border-gray-300 p-2">
                <option value="">Selecione um paciente</option>
                <option value="1">Ana Oliveira</option>
                <option value="2">Carlos Mendes</option>
                <option value="3">Mariana Costa</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="medications">Medicamentos</Label>
              <textarea
                id="medications"
                className="w-full rounded-md border border-gray-300 p-2"
                rows={4}
                placeholder="Lista de medicamentos e posologia..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="instructions">Instruções</Label>
              <textarea
                id="instructions"
                className="w-full rounded-md border border-gray-300 p-2"
                rows={4}
                placeholder="Instruções para o paciente..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreatePrescriptionDialogOpen(false)}>Cancelar</Button>
            <Button onClick={confirmCreatePrescription}>Criar Prescrição</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog para Responder Consulta */}
      <Dialog open={isResponseDialogOpen} onOpenChange={setIsResponseDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Responder Solicitação</DialogTitle>
            <DialogDescription>
              Forneça informações adicionais sobre a prescrição de {selectedPrescription?.patient}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <p>Medicamentos: {selectedPrescription?.medications}</p>
              <p>Status: Em análise</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="response-message">Sua Resposta</Label>
              <textarea 
                id="response-message" 
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                rows={4}
                value={responseMessage}
                onChange={(e) => setResponseMessage(e.target.value)}
                placeholder="Forneça as informações solicitadas..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsResponseDialogOpen(false)}>Cancelar</Button>
            <Button onClick={confirmResponse}>Enviar Resposta</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DoctorPrescriptions;
