
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Stethoscope, 
  FilePlus, 
  FileText, 
  MessageSquare, 
  Calendar, 
  ClipboardList, 
  UserCircle,
  Clock,
  Save,
  PlusCircle,
  CheckCircle2
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";

const DoctorConsultation = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("info");
  const [patientNotes, setPatientNotes] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [treatment, setTreatment] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  // Dados de exemplo do paciente
  const patient = {
    id: 123,
    name: "Maria Silva",
    age: 42,
    gender: "Feminino",
    date: "24/04/2024",
    time: "10:30",
    reason: "Dor de cabeça recorrente",
    appointmentType: "presencial"
  };

  const [medicalHistory, setMedicalHistory] = useState([
    { date: "15/01/2024", description: "Consulta de rotina", doctor: "Dra. Ana Santos" },
    { date: "10/10/2023", description: "Gripe", doctor: "Dr. João Oliveira" },
    { date: "05/07/2023", description: "Exames anuais", doctor: "Dr. Carlos Mendes" },
  ]);

  const handleSaveConsultation = () => {
    setIsSaving(true);
    
    // Simulando um delay de salvamento
    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: "Consulta Salva",
        description: "As informações da consulta foram salvas com sucesso.",
      });
    }, 1000);
  };

  const handleFinishConsultation = () => {
    setIsFinished(true);
    
    // Criar o registro da consulta atual
    const today = new Date();
    const formattedDate = today.toLocaleDateString('pt-BR');
    
    const currentConsultationRecord = {
      date: formattedDate,
      description: diagnosis ? 
        `Diagnóstico: ${diagnosis}. Tratamento: ${treatment}` : 
        "Consulta realizada",
      doctor: "Dr. Sarah Wilson", // Nome do médico atual
      notes: patientNotes
    };
    
    // Adicionar ao histórico médico
    setMedicalHistory(prev => [currentConsultationRecord, ...prev]);
    
    // Mostra mensagem de sucesso
    toast({
      title: "Consulta Finalizada",
      description: "A consulta foi finalizada e adicionada ao histórico médico do paciente.",
    });
    
    // Simula um delay antes de redirecionar
    setTimeout(() => {
      navigate("/medico/agendamento", { 
        state: { 
          consultationCompleted: true,
          patientName: patient.name,
          consultationDate: formattedDate
        } 
      });
    }, 2000);
  };

  const handleCreatePrescription = () => {
    // Salva a consulta primeiro
    handleSaveConsultation();
    
    // Navega para a página de prescrições
    navigate("/medico/receitas", { 
      state: { 
        fromConsultation: true,
        patientId: patient.id,
        patientName: patient.name,
        diagnosis: diagnosis,
        treatment: treatment
      } 
    });
  };

  // Componente para exibir um registro de histórico médico
  const HistoryRecord = ({ record }) => (
    <Card className="mb-4">
      <CardContent className="p-4">
        <div className="flex justify-between">
          <p className="text-sm font-medium">{record.date}</p>
          <p className="text-sm text-muted-foreground">{record.doctor}</p>
        </div>
        <p className="text-sm mt-1">{record.description}</p>
        {record.notes && (
          <div className="mt-2 pt-2 border-t border-gray-100">
            <p className="text-xs text-gray-500">Anotações:</p>
            <p className="text-sm">{record.notes}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Stethoscope className="h-6 w-6 mr-2 text-primary" />
            <h1 className="text-2xl font-bold">Consulta</h1>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={handleSaveConsultation}
              disabled={isSaving || isFinished}
            >
              {isSaving ? (
                <>Salvando...</>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Salvar
                </>
              )}
            </Button>
            <Button 
              onClick={handleFinishConsultation}
              disabled={isFinished}
              className={isFinished ? "bg-green-600" : ""}
            >
              {isFinished ? (
                <>
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Finalizada
                </>
              ) : (
                <>Finalizar Consulta</>
              )}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center">
                <UserCircle className="h-5 w-5 mr-2" />
                Paciente
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-lg font-medium">{patient.name}</p>
                <p className="text-sm text-muted-foreground">{patient.age} anos - {patient.gender}</p>
              </div>
              <div className="pt-2">
                <div className="flex items-center text-sm mb-1">
                  <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                  {patient.date}
                </div>
                <div className="flex items-center text-sm mb-1">
                  <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                  {patient.time}
                </div>
                <div className="flex items-center text-sm">
                  <span className={`mt-2 inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    patient.appointmentType === "presencial" 
                      ? "bg-purple-100 text-purple-800" 
                      : "bg-cyan-100 text-cyan-800"
                  }`}>
                    {patient.appointmentType === "presencial" ? "Presencial" : "Online"}
                  </span>
                </div>
              </div>
              <div className="pt-2">
                <p className="text-sm font-medium">Motivo da Consulta:</p>
                <p className="text-sm">{patient.reason}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader className="pb-2">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="info">Informações</TabsTrigger>
                  <TabsTrigger value="history">Histórico</TabsTrigger>
                  <TabsTrigger value="diagnosis">Diagnóstico</TabsTrigger>
                  <TabsTrigger value="prescription">Prescrição</TabsTrigger>
                </TabsList>
              
                <TabsContent value="info" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="notes">Anotações da Consulta</Label>
                    <Textarea
                      id="notes"
                      placeholder="Registre as informações do paciente..."
                      value={patientNotes}
                      onChange={(e) => setPatientNotes(e.target.value)}
                      rows={10}
                      disabled={isFinished}
                    />
                  </div>
                  <div className="flex justify-end">
                    <Button 
                      onClick={handleSaveConsultation}
                      disabled={isSaving || isFinished}
                    >
                      Salvar Anotações
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="history" className="mt-4">
                  <div className="space-y-4">
                    <h3 className="text-sm font-medium">Histórico Médico</h3>
                    {medicalHistory.map((record, index) => (
                      <HistoryRecord key={index} record={record} />
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="diagnosis" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="diagnosis">Diagnóstico</Label>
                    <Textarea
                      id="diagnosis"
                      placeholder="Registre o diagnóstico do paciente..."
                      value={diagnosis}
                      onChange={(e) => setDiagnosis(e.target.value)}
                      rows={5}
                      disabled={isFinished}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="treatment">Tratamento Recomendado</Label>
                    <Textarea
                      id="treatment"
                      placeholder="Registre o tratamento recomendado..."
                      value={treatment}
                      onChange={(e) => setTreatment(e.target.value)}
                      rows={5}
                      disabled={isFinished}
                    />
                  </div>
                  <div className="flex justify-end">
                    <Button 
                      onClick={handleSaveConsultation}
                      disabled={isSaving || isFinished}
                    >
                      Salvar Diagnóstico
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="prescription" className="mt-4">
                  <div className="p-6 flex flex-col items-center justify-center min-h-[300px]">
                    <Button 
                      onClick={handleCreatePrescription} 
                      className="gap-2"
                      disabled={isFinished}
                    >
                      <PlusCircle className="h-5 w-5" />
                      Criar Nova Prescrição
                    </Button>
                    <p className="text-sm text-muted-foreground mt-4 text-center">
                      Crie uma nova prescrição para o paciente com medicamentos e orientações
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardHeader>
            <CardContent>
              {/* Content is now handled inside the TabsContent components */}
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Prescrições Anteriores
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Dipirona 500mg</p>
                    <p className="text-sm text-muted-foreground">Emitida em 10/10/2023</p>
                  </div>
                  <Button variant="outline" size="sm">Visualizar</Button>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Omeprazol 40mg</p>
                    <p className="text-sm text-muted-foreground">Emitida em 05/07/2023</p>
                  </div>
                  <Button variant="outline" size="sm">Visualizar</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <ClipboardList className="h-5 w-5 mr-2" />
                Exames Recentes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Hemograma Completo</p>
                    <p className="text-sm text-muted-foreground">Realizado em 15/01/2024</p>
                  </div>
                  <Button variant="outline" size="sm">Visualizar</Button>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Radiografia de Tórax</p>
                    <p className="text-sm text-muted-foreground">Realizado em 15/01/2024</p>
                  </div>
                  <Button variant="outline" size="sm">Visualizar</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DoctorConsultation;
