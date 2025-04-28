
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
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
import { Utensils, Plus, Search, PlusCircle, Edit, Trash, UserCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const DoctorDiet = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<string | null>("Maria Silva");
  const [dietPlan, setDietPlan] = useState({
    breakfast: "Yogurte natural com frutas e cereais integrais",
    morningSnack: "1 fruta + 1 punhado de oleaginosas (castanhas, nozes)",
    lunch: "Proteína magra (frango ou peixe) + arroz integral + vegetais",
    afternoonSnack: "Chá verde + torrada integral com pasta de abacate",
    dinner: "Sopa de legumes com frango desfiado + salada",
    nightSnack: "Chá de camomila + 1 fatia de queijo branco",
    restrictions: "Evitar alimentos com alto teor de sódio e açúcares refinados",
    notes: "Beber pelo menos 2L de água por dia. Evitar refrigerantes e bebidas alcoólicas."
  });

  // Dados de exemplo
  const patients = [
    "Maria Silva",
    "João Santos",
    "Pedro Oliveira",
    "Ana Costa",
    "Carlos Mendes"
  ];

  const dietHistory = [
    { id: 1, date: "10/04/2024", title: "Dieta para hipertensão", patient: "Maria Silva" },
    { id: 2, date: "05/03/2024", title: "Dieta para diabetes", patient: "Maria Silva" },
    { id: 3, date: "15/01/2024", title: "Dieta de emagrecimento", patient: "Maria Silva" },
  ];

  const handleSaveDiet = () => {
    toast({
      title: "Plano Alimentar Salvo",
      description: `O plano alimentar de ${selectedPatient} foi salvo com sucesso.`,
    });
  };

  const handleSelectPatient = (patient: string) => {
    setSelectedPatient(patient);
    toast({
      description: `Paciente ${patient} selecionado.`,
    });
  };

  const handleCreateNewDiet = () => {
    toast({
      title: "Novo Plano Alimentar",
      description: "Criando novo plano alimentar.",
    });
    // Reset form fields
    setDietPlan({
      breakfast: "",
      morningSnack: "",
      lunch: "",
      afternoonSnack: "",
      dinner: "",
      nightSnack: "",
      restrictions: "",
      notes: ""
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Utensils className="h-6 w-6 mr-2 text-primary" />
            <h1 className="text-2xl font-bold">Planos Alimentares</h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleCreateNewDiet}>
              <Plus className="h-4 w-4 mr-2" />
              Novo Plano
            </Button>
            <Button onClick={handleSaveDiet}>
              Salvar Plano
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle className="text-lg">Pacientes</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="p-4">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar paciente..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
              </div>
              <div className="border-t">
                {patients.map((patient) => (
                  <div
                    key={patient}
                    className={`flex items-center p-3 border-b cursor-pointer hover:bg-gray-50 ${
                      selectedPatient === patient ? "bg-gray-50" : ""
                    }`}
                    onClick={() => handleSelectPatient(patient)}
                  >
                    <UserCircle className="h-5 w-5 mr-2 text-muted-foreground" />
                    <span>{patient}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-3">
            <CardHeader>
              <CardTitle className="text-lg">Plano Alimentar</CardTitle>
              <CardDescription>
                {selectedPatient ? `Plano alimentar atual de ${selectedPatient}` : "Selecione um paciente"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="space-y-2">
                  <Label htmlFor="breakfast">Café da Manhã</Label>
                  <Textarea
                    id="breakfast"
                    value={dietPlan.breakfast}
                    onChange={(e) => setDietPlan({ ...dietPlan, breakfast: e.target.value })}
                    placeholder="Ex: Iogurte natural com frutas e cereais"
                    rows={2}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="morningSnack">Lanche da Manhã</Label>
                  <Textarea
                    id="morningSnack"
                    value={dietPlan.morningSnack}
                    onChange={(e) => setDietPlan({ ...dietPlan, morningSnack: e.target.value })}
                    placeholder="Ex: 1 fruta + oleaginosas"
                    rows={2}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lunch">Almoço</Label>
                  <Textarea
                    id="lunch"
                    value={dietPlan.lunch}
                    onChange={(e) => setDietPlan({ ...dietPlan, lunch: e.target.value })}
                    placeholder="Ex: Proteína + carboidrato + vegetais"
                    rows={2}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="afternoonSnack">Lanche da Tarde</Label>
                  <Textarea
                    id="afternoonSnack"
                    value={dietPlan.afternoonSnack}
                    onChange={(e) => setDietPlan({ ...dietPlan, afternoonSnack: e.target.value })}
                    placeholder="Ex: Chá + sanduíche natural"
                    rows={2}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dinner">Jantar</Label>
                  <Textarea
                    id="dinner"
                    value={dietPlan.dinner}
                    onChange={(e) => setDietPlan({ ...dietPlan, dinner: e.target.value })}
                    placeholder="Ex: Sopa + proteína leve"
                    rows={2}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nightSnack">Ceia</Label>
                  <Textarea
                    id="nightSnack"
                    value={dietPlan.nightSnack}
                    onChange={(e) => setDietPlan({ ...dietPlan, nightSnack: e.target.value })}
                    placeholder="Ex: Chá + biscoito integral"
                    rows={2}
                  />
                </div>
              </div>
              
              <div className="space-y-2 mb-6">
                <Label htmlFor="restrictions">Restrições Alimentares</Label>
                <Textarea
                  id="restrictions"
                  value={dietPlan.restrictions}
                  onChange={(e) => setDietPlan({ ...dietPlan, restrictions: e.target.value })}
                  placeholder="Liste as restrições alimentares do paciente"
                  rows={2}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="notes">Observações e Recomendações</Label>
                <Textarea
                  id="notes"
                  value={dietPlan.notes}
                  onChange={(e) => setDietPlan({ ...dietPlan, notes: e.target.value })}
                  placeholder="Observações adicionais, como ingestão de água, etc."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Histórico de Planos Alimentares</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Data</TableHead>
                  <TableHead>Título</TableHead>
                  <TableHead>Paciente</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dietHistory.map((diet) => (
                  <TableRow key={diet.id}>
                    <TableCell>{diet.date}</TableCell>
                    <TableCell>{diet.title}</TableCell>
                    <TableCell>{diet.patient}</TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash className="h-4 w-4" />
                        </Button>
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
  );
};

export default DoctorDiet;
