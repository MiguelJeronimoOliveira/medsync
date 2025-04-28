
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
import { ClipboardList, Plus, Search, FileText, Edit, Download, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";

const DoctorRecipes = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  // Dados de exemplo
  const recipes = [
    { id: 1, date: "24/04/2024", patient: "Maria Silva", medications: "Dipirona 500mg, Ibuprofeno 600mg", status: "active" },
    { id: 2, date: "20/04/2024", patient: "João Santos", medications: "Amoxicilina 500mg", status: "active" },
    { id: 3, date: "15/04/2024", patient: "Pedro Oliveira", medications: "Omeprazol 20mg, Paracetamol 750mg", status: "active" },
    { id: 4, date: "10/04/2024", patient: "Ana Costa", medications: "Losartana 50mg", status: "expired" },
    { id: 5, date: "05/04/2024", patient: "Carlos Mendes", medications: "Dipirona 500mg", status: "expired" },
  ];

  const handleNewRecipe = () => {
    toast({
      title: "Nova Receita",
      description: "Formulário de nova receita aberto.",
    });
  };

  const handleEditRecipe = (recipeId: number) => {
    toast({
      title: "Editar Receita",
      description: `Editando receita #${recipeId}.`,
    });
  };

  const handleDownloadRecipe = (recipeId: number) => {
    toast({
      title: "Download de Receita",
      description: `O download da receita #${recipeId} foi iniciado.`,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <ClipboardList className="h-6 w-6 mr-2 text-primary" />
            <h1 className="text-2xl font-bold">Receitas</h1>
          </div>
          <Button onClick={handleNewRecipe}>
            <Plus className="h-4 w-4 mr-2" />
            Nova Receita
          </Button>
        </div>

        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center w-full max-w-md">
            <Input
              placeholder="Buscar por paciente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="mr-2"
            />
            <Button variant="outline">
              <Search className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-2" />
            <Input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-40"
            />
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Receitas Emitidas</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Paciente</TableHead>
                  <TableHead>Medicamentos</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recipes.map((recipe) => (
                  <TableRow key={recipe.id}>
                    <TableCell>#{recipe.id}</TableCell>
                    <TableCell>{recipe.date}</TableCell>
                    <TableCell>{recipe.patient}</TableCell>
                    <TableCell>{recipe.medications}</TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        recipe.status === "active" 
                          ? "bg-green-100 text-green-800" 
                          : "bg-gray-100 text-gray-800"
                      }`}>
                        {recipe.status === "active" ? "Ativa" : "Expirada"}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditRecipe(recipe.id)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDownloadRecipe(recipe.id)}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                        >
                          <FileText className="h-4 w-4" />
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

export default DoctorRecipes;
