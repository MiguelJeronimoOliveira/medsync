
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BarChart3,
  MapPin,
  Pill,
  Clock,
  Search,
  FileText,
  ArrowRight,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/use-toast";

// Dados simulados de farmácias
const pharmacies = [
  {
    id: 1,
    name: "Farmácia Central",
    address: "Av. Paulista, 1500",
    distance: "1.2 km",
    rating: 4.8,
    isOpen: true,
    hasDelivery: true,
  },
  {
    id: 2,
    name: "Drogaria São Paulo",
    address: "Rua Augusta, 2300",
    distance: "2.8 km",
    rating: 4.5,
    isOpen: true,
    hasDelivery: true,
  },
  {
    id: 3,
    name: "Drogasil",
    address: "Rua Oscar Freire, 958",
    distance: "3.5 km",
    rating: 4.7,
    isOpen: true,
    hasDelivery: true,
  },
  {
    id: 4,
    name: "Ultrafarma",
    address: "Av. Brigadeiro Faria Lima, 3900",
    distance: "4.2 km",
    rating: 4.3,
    isOpen: false,
    hasDelivery: true,
  },
  {
    id: 5,
    name: "Farmácia do Povo",
    address: "Av. Santo Amaro, 1200",
    distance: "5.0 km",
    rating: 4.4,
    isOpen: true,
    hasDelivery: false,
  },
];

// Dados simulados de medicamentos
const medications = [
  {
    id: 1,
    name: "Losartana 50mg",
    pharmacy: "Farmácia Central",
    price: 15.90,
    available: true,
    prescription: true,
  },
  {
    id: 2,
    name: "Dipirona 500mg",
    pharmacy: "Drogaria São Paulo",
    price: 8.50,
    available: true,
    prescription: false,
  },
  {
    id: 3,
    name: "Omeprazol 20mg",
    pharmacy: "Drogasil",
    price: 12.30,
    available: true,
    prescription: false,
  },
  {
    id: 4,
    name: "Paracetamol 750mg",
    pharmacy: "Farmácia Central",
    price: 9.90,
    available: true,
    prescription: false,
  },
  {
    id: 5,
    name: "Atorvastatina 20mg",
    pharmacy: "Ultrafarma",
    price: 25.80,
    available: false,
    prescription: true,
  },
];

// Histórico simulado de pedidos
const orderHistory = [
  {
    id: 1,
    date: "22/04/2024",
    pharmacy: "Farmácia Central",
    items: 3,
    total: 45.90,
    status: "Entregue",
  },
  {
    id: 2,
    date: "15/04/2024",
    pharmacy: "Drogaria São Paulo",
    items: 2,
    total: 32.50,
    status: "Entregue",
  },
  {
    id: 3,
    date: "08/04/2024",
    pharmacy: "Drogasil",
    items: 1,
    total: 18.30,
    status: "Entregue",
  },
];

const PharmaciesDashboard = () => {
  const [activeTab, setActiveTab] = useState("nearby");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPharmacy, setSelectedPharmacy] = useState<string | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  const filteredPharmacies = pharmacies.filter(pharmacy =>
    pharmacy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pharmacy.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleViewMedications = (pharmacyId: number, pharmacyName: string) => {
    setSelectedPharmacy(pharmacyName);
    setActiveTab("medications");
    toast({
      description: `Visualizando medicamentos da ${pharmacyName}`,
    });
  };

  const filteredMedications = medications.filter(med => 
    !selectedPharmacy || med.pharmacy === selectedPharmacy
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Farmácias</h1>
            <p className="text-gray-500">Encontre medicamentos e farmácias próximas</p>
          </div>
          <div className="mt-4 md:mt-0">
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Buscar farmácia..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="nearby">Farmácias Próximas</TabsTrigger>
            <TabsTrigger value="medications">Medicamentos</TabsTrigger>
            <TabsTrigger value="orders">Meus Pedidos</TabsTrigger>
          </TabsList>

          <TabsContent value="nearby" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPharmacies.map((pharmacy) => (
                <Card key={pharmacy.id}>
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{pharmacy.name}</CardTitle>
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                        pharmacy.isOpen 
                          ? "bg-green-100 text-green-800" 
                          : "bg-red-100 text-red-800"
                      }`}>
                        {pharmacy.isOpen ? "Aberto" : "Fechado"}
                      </span>
                    </div>
                    <CardDescription className="flex items-center">
                      <MapPin className="h-3.5 w-3.5 mr-1" />
                      {pharmacy.address}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pb-3">
                    <div className="flex justify-between text-sm mb-3">
                      <span className="text-muted-foreground flex items-center">
                        <Clock className="h-3.5 w-3.5 mr-1" />
                        Distância: {pharmacy.distance}
                      </span>
                      <span className="font-medium">★ {pharmacy.rating}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <span className="text-muted-foreground mr-2">Serviços:</span>
                      <span className={pharmacy.hasDelivery ? "text-green-600" : "text-red-600"}>
                        {pharmacy.hasDelivery ? "Entrega disponível" : "Sem entrega"}
                      </span>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-1">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full"
                      onClick={() => handleViewMedications(pharmacy.id, pharmacy.name)}
                    >
                      Ver medicamentos
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="medications" className="space-y-6">
            <div className="flex justify-between items-center mb-4">
              <div className="relative max-w-md w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Buscar medicamento..."
                  className="pl-10"
                />
              </div>
              {selectedPharmacy && (
                <Button variant="outline" onClick={() => setSelectedPharmacy(null)}>
                  {selectedPharmacy ? `Filtrado por: ${selectedPharmacy}` : "Todas as farmácias"}
                </Button>
              )}
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle>Medicamentos Disponíveis</CardTitle>
                <CardDescription>
                  {selectedPharmacy 
                    ? `Medicamentos disponíveis em ${selectedPharmacy}`
                    : "Verifique preços e disponibilidade"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Medicamento</TableHead>
                      <TableHead>Farmácia</TableHead>
                      <TableHead>Preço</TableHead>
                      <TableHead>Disponibilidade</TableHead>
                      <TableHead>Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMedications.map((med) => (
                      <TableRow key={med.id}>
                        <TableCell className="font-medium">
                          {med.name}
                          {med.prescription && (
                            <span className="ml-2 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium bg-blue-100 text-blue-800">
                              Receita
                            </span>
                          )}
                        </TableCell>
                        <TableCell>{med.pharmacy}</TableCell>
                        <TableCell>R$ {med.price.toFixed(2)}</TableCell>
                        <TableCell>
                          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            med.available 
                              ? "bg-green-100 text-green-800" 
                              : "bg-red-100 text-red-800"
                          }`}>
                            {med.available ? "Disponível" : "Indisponível"}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            disabled={!med.available || (med.prescription && true)}
                          >
                            {med.prescription ? "Enviar Receita" : "Reservar"}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Histórico de Pedidos</CardTitle>
                <CardDescription>
                  Seus pedidos nas farmácias
                </CardDescription>
              </CardHeader>
              <CardContent>
                {orderHistory.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nº Pedido</TableHead>
                        <TableHead>Data</TableHead>
                        <TableHead>Farmácia</TableHead>
                        <TableHead>Itens</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {orderHistory.map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-medium">#{order.id}</TableCell>
                          <TableCell>{order.date}</TableCell>
                          <TableCell>{order.pharmacy}</TableCell>
                          <TableCell>{order.items}</TableCell>
                          <TableCell>R$ {order.total.toFixed(2)}</TableCell>
                          <TableCell>
                            <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-green-100 text-green-800">
                              {order.status}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm">
                              <FileText className="h-4 w-4 mr-2" />
                              Detalhes
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">Você ainda não realizou nenhum pedido</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default PharmaciesDashboard;
