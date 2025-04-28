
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
import { Truck, Search, Eye, CheckCircle, MapPin, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

const PharmacyDeliveries = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedDelivery, setSelectedDelivery] = useState<any>(null);
  const [viewDetailsOpen, setViewDetailsOpen] = useState(false);
  const [trackingOpen, setTrackingOpen] = useState(false);

  // Dados de exemplo
  const deliveries = [
    { id: 1, date: "24/04/2024", patient: "Maria Silva", address: "Rua das Flores, 123", items: 3, total: 87.90, status: "preparing" },
    { id: 2, date: "24/04/2024", patient: "João Santos", address: "Av. Principal, 456", items: 1, total: 45.60, status: "in_transit" },
    { id: 3, date: "23/04/2024", patient: "Pedro Oliveira", address: "Rua do Comércio, 789", items: 2, total: 120.50, status: "delivered" },
    { id: 4, date: "22/04/2024", patient: "Ana Costa", address: "Rua da Praia, 234", items: 5, total: 165.80, status: "delivered" },
  ];

  const filteredDeliveries = deliveries.filter(delivery => {
    const matchesSearch = delivery.patient.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDate = dateFilter ? delivery.date === dateFilter : true;
    return matchesSearch && matchesDate;
  });

  const handleSearch = () => {
    toast({
      description: "Pesquisa realizada.",
    });
  };

  const handleDateFilter = (date: string) => {
    setDateFilter(date);
    toast({
      description: date ? `Filtrando por data: ${date}` : "Filtro de data removido.",
    });
  };

  const handleViewDetails = (delivery: any) => {
    setSelectedDelivery(delivery);
    setViewDetailsOpen(true);
  };

  const handleSendDelivery = (deliveryId: number) => {
    toast({
      title: "Entrega Enviada",
      description: `A entrega #${deliveryId} foi enviada.`,
    });
  };

  const handleCompleteDelivery = (deliveryId: number) => {
    toast({
      title: "Entrega Concluída",
      description: `A entrega #${deliveryId} foi marcada como concluída.`,
    });
  };

  const handleTrackDelivery = (delivery: any) => {
    setSelectedDelivery(delivery);
    setTrackingOpen(true);
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "preparing":
        return "bg-yellow-100 text-yellow-800";
      case "in_transit":
        return "bg-blue-100 text-blue-800";
      case "delivered":
        return "bg-green-100 text-green-800";
      default:
        return "";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "preparing":
        return "Em Preparação";
      case "in_transit":
        return "Em Trânsito";
      case "delivered":
        return "Entregue";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Truck className="h-6 w-6 mr-2 text-primary" />
            <h1 className="text-2xl font-bold">Entregas</h1>
          </div>
        </div>

        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center w-full max-w-md">
            <Input
              placeholder="Buscar por paciente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="mr-2"
            />
            <Button variant="outline" onClick={handleSearch}>
              <Search className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-2" />
            <Input
              type="date"
              value={dateFilter}
              onChange={(e) => handleDateFilter(e.target.value)}
              className="w-40"
            />
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Gestão de Entregas</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Paciente</TableHead>
                  <TableHead>Endereço</TableHead>
                  <TableHead>Itens</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDeliveries.length > 0 ? (
                  filteredDeliveries.map((delivery) => (
                    <TableRow key={delivery.id}>
                      <TableCell>#{delivery.id}</TableCell>
                      <TableCell>{delivery.date}</TableCell>
                      <TableCell>{delivery.patient}</TableCell>
                      <TableCell className="max-w-[200px] truncate" title={delivery.address}>{delivery.address}</TableCell>
                      <TableCell>{delivery.items}</TableCell>
                      <TableCell>R$ {delivery.total.toFixed(2)}</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadgeClass(delivery.status)}`}>
                          {getStatusLabel(delivery.status)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewDetails(delivery)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          {delivery.status === "preparing" && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleSendDelivery(delivery.id)}
                            >
                              <Truck className="h-4 w-4 text-blue-600" />
                            </Button>
                          )}
                          {delivery.status === "in_transit" && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleCompleteDelivery(delivery.id)}
                            >
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            </Button>
                          )}
                          {(delivery.status === "preparing" || delivery.status === "in_transit") && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleTrackDelivery(delivery)}
                            >
                              <MapPin className="h-4 w-4 text-purple-600" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-4">
                      Nenhuma entrega encontrada
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* View Details Dialog */}
      <Dialog open={viewDetailsOpen} onOpenChange={setViewDetailsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Detalhes da Entrega #{selectedDelivery?.id}</DialogTitle>
            <DialogDescription>
              Informações detalhadas sobre a entrega.
            </DialogDescription>
          </DialogHeader>
          {selectedDelivery && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Data</p>
                  <p>{selectedDelivery.date}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Status</p>
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadgeClass(selectedDelivery.status)}`}>
                    {getStatusLabel(selectedDelivery.status)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Paciente</p>
                  <p>{selectedDelivery.patient}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Total</p>
                  <p>R$ {selectedDelivery.total.toFixed(2)}</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">Endereço de Entrega</p>
                <p>{selectedDelivery.address}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">Itens na Entrega</p>
                <ul className="list-disc pl-5 mt-2">
                  <li>Item de exemplo 1</li>
                  <li>Item de exemplo 2</li>
                  <li>Item de exemplo 3</li>
                </ul>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setViewDetailsOpen(false)}>Fechar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Tracking Dialog */}
      <Dialog open={trackingOpen} onOpenChange={setTrackingOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Rastreamento da Entrega #{selectedDelivery?.id}</DialogTitle>
            <DialogDescription>
              Acompanhe o status atual da entrega.
            </DialogDescription>
          </DialogHeader>
          {selectedDelivery && (
            <div className="space-y-4">
              <div className="rounded-lg bg-gray-50 p-4">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <Truck className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Entrega para {selectedDelivery.patient}</p>
                    <p className="text-sm text-gray-500">{selectedDelivery.address}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    <p className="text-sm">Pedido recebido</p>
                    <p className="text-xs text-gray-500 ml-auto">9:00</p>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    <p className="text-sm">Preparação iniciada</p>
                    <p className="text-xs text-gray-500 ml-auto">9:15</p>
                  </div>
                  {selectedDelivery.status === "in_transit" || selectedDelivery.status === "delivered" ? (
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                      <p className="text-sm">Saiu para entrega</p>
                      <p className="text-xs text-gray-500 ml-auto">9:45</p>
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-gray-300 rounded-full mr-2"></div>
                      <p className="text-sm text-gray-500">Aguardando envio</p>
                      <p className="text-xs text-gray-500 ml-auto">-</p>
                    </div>
                  )}
                  {selectedDelivery.status === "delivered" ? (
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                      <p className="text-sm">Entregue</p>
                      <p className="text-xs text-gray-500 ml-auto">10:30</p>
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-gray-300 rounded-full mr-2"></div>
                      <p className="text-sm text-gray-500">Entrega pendente</p>
                      <p className="text-xs text-gray-500 ml-auto">-</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Tempo estimado de entrega: 
                  <span className="font-medium ml-1">
                    {selectedDelivery.status === "delivered" 
                      ? "Entregue" 
                      : selectedDelivery.status === "in_transit" 
                      ? "15-30 minutos" 
                      : "45-60 minutos"}
                  </span>
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setTrackingOpen(false)}>Fechar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PharmacyDeliveries;
