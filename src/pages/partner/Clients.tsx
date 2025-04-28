
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, UserPlus, Mail, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import PartnerNavigation from "@/components/PartnerNavigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Client = {
  id: string;
  name: string;
  email: string;
  phone: string;
  registrationDate: string;
  lastPurchase: string;
  totalSpent: number;
};

const PartnerClients = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");

  // Dados de exemplo
  const clients: Client[] = [
    {
      id: "1",
      name: "Maria Silva",
      email: "maria.silva@email.com",
      phone: "(11) 98765-4321",
      registrationDate: "15/01/2023",
      lastPurchase: "22/07/2023",
      totalSpent: 1250.75
    },
    {
      id: "2",
      name: "João Santos",
      email: "joao.santos@email.com",
      phone: "(11) 91234-5678",
      registrationDate: "03/03/2023",
      lastPurchase: "18/07/2023",
      totalSpent: 876.50
    },
    {
      id: "3",
      name: "Ana Oliveira",
      email: "ana.oliveira@email.com",
      phone: "(21) 99876-5432",
      registrationDate: "22/05/2023",
      lastPurchase: "20/07/2023",
      totalSpent: 623.25
    },
    {
      id: "4",
      name: "Carlos Ferreira",
      email: "carlos.ferreira@email.com",
      phone: "(11) 97654-3210",
      registrationDate: "10/02/2023",
      lastPurchase: "15/07/2023",
      totalSpent: 1875.30
    },
    {
      id: "5",
      name: "Beatriz Costa",
      email: "beatriz.costa@email.com",
      phone: "(21) 98765-1234",
      registrationDate: "05/04/2023",
      lastPurchase: "19/07/2023",
      totalSpent: 934.45
    }
  ];

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.phone.includes(searchTerm)
  );

  const handleAddClient = () => {
    toast({
      title: "Função em desenvolvimento",
      description: "A funcionalidade de adicionar clientes será implementada em breve.",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <PartnerNavigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Clientes</h1>
            <Button onClick={handleAddClient}>
              <UserPlus className="h-4 w-4 mr-2" />
              Adicionar Cliente
            </Button>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center w-full max-w-md">
              <Input
                placeholder="Buscar cliente..."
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
              <CardTitle>Lista de Clientes</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead>Contato</TableHead>
                    <TableHead>Data de Cadastro</TableHead>
                    <TableHead>Última Compra</TableHead>
                    <TableHead className="text-right">Total Gasto</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredClients.map((client) => (
                    <TableRow key={client.id}>
                      <TableCell className="font-medium">{client.name}</TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Mail className="h-3 w-3 mr-1" />
                            {client.email}
                          </div>
                          <div className="flex items-center text-sm text-muted-foreground mt-1">
                            <Phone className="h-3 w-3 mr-1" />
                            {client.phone}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{client.registrationDate}</TableCell>
                      <TableCell>{client.lastPurchase}</TableCell>
                      <TableCell className="text-right">R$ {client.totalSpent.toFixed(2)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              
              {filteredClients.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">Nenhum cliente encontrado</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PartnerClients;
