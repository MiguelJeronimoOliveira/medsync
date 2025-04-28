
import { useState, useEffect } from "react";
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
import { PackageCheck, Search, Eye, CheckCircle, XCircle, Calendar, Truck, Printer } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type RequestStatus = "pending" | "approved" | "ready" | "delivered" | "cancelled";

interface RequestItem {
  id: number;
  date: string;
  patient: string;
  items: number;
  total: number;
  status: RequestStatus;
}

interface RequestDetail {
  id: number;
  name: string;
  quantity: number;
  price: number;
}

const PharmacyRequests = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [viewDetailsOpen, setViewDetailsOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<RequestItem | null>(null);
  const [markAsReadyOpen, setMarkAsReadyOpen] = useState(false);
  const [markAsDeliveredOpen, setMarkAsDeliveredOpen] = useState(false);
  const [printReceiptOpen, setPrintReceiptOpen] = useState(false);

  // Dados de exemplo
  const [requests, setRequests] = useState<RequestItem[]>([
    { id: 1, date: "24/04/2024", patient: "Maria Silva", items: 3, total: 87.90, status: "pending" },
    { id: 2, date: "23/04/2024", patient: "João Santos", items: 1, total: 45.60, status: "approved" },
    { id: 3, date: "22/04/2024", patient: "Pedro Oliveira", items: 2, total: 120.50, status: "ready" },
    { id: 4, date: "20/04/2024", patient: "Ana Costa", items: 5, total: 165.80, status: "delivered" },
    { id: 5, date: "19/04/2024", patient: "Marcos Ribeiro", items: 2, total: 56.70, status: "cancelled" },
  ]);

  // Mock de detalhes dos itens de uma encomenda
  const [requestDetails, setRequestDetails] = useState<{ [key: number]: RequestDetail[] }>({
    1: [
      { id: 1, name: "Paracetamol 500mg", quantity: 2, price: 15.90 },
      { id: 2, name: "Dipirona 1g", quantity: 1, price: 12.50 },
      { id: 3, name: "Omeprazol 20mg", quantity: 1, price: 59.50 },
    ],
    2: [
      { id: 4, name: "Amoxicilina 500mg", quantity: 1, price: 45.60 },
    ],
    3: [
      { id: 5, name: "Ibuprofeno 600mg", quantity: 1, price: 35.90 },
      { id: 6, name: "Cetoprofeno 100mg", quantity: 1, price: 84.60 },
    ],
    4: [
      { id: 7, name: "Atenolol 50mg", quantity: 1, price: 22.40 },
      { id: 8, name: "Losartana 50mg", quantity: 1, price: 31.20 },
      { id: 9, name: "Sertralina 50mg", quantity: 1, price: 54.70 },
      { id: 10, name: "Fluoxetina 20mg", quantity: 1, price: 38.90 },
      { id: 11, name: "Clonazepam 2mg", quantity: 1, price: 18.60 },
    ],
    5: [
      { id: 12, name: "Dexametasona Creme", quantity: 1, price: 28.90 },
      { id: 13, name: "Neosaldina", quantity: 1, price: 27.80 },
    ],
  });

  // Add useEffect for filtering based on URL params or local storage if needed
  useEffect(() => {
    // Check if there's a saved filter in localStorage
    const savedFilter = localStorage.getItem('pharmacyRequestsFilter');
    if (savedFilter) {
      try {
        const filter = JSON.parse(savedFilter);
        setSearchTerm(filter.searchTerm || '');
        setDateFilter(filter.dateFilter || '');
      } catch (error) {
        console.error('Error parsing saved filter:', error);
      }
    }
  }, []);

  const handleSearch = () => {
    // Save current filters to localStorage
    localStorage.setItem('pharmacyRequestsFilter', JSON.stringify({
      searchTerm,
      dateFilter
    }));
    
    toast({
      title: "Busca realizada",
      description: `Busca por "${searchTerm}" realizada com sucesso.`,
    });
  };

  const handleDateFilter = () => {
    if (!dateFilter) {
      toast({
        title: "Data não selecionada",
        description: "Por favor, selecione uma data para filtrar.",
        variant: "destructive"
      });
      return;
    }
    
    // Save current filters to localStorage
    localStorage.setItem('pharmacyRequestsFilter', JSON.stringify({
      searchTerm,
      dateFilter
    }));
    
    toast({
      title: "Filtro aplicado",
      description: `Exibindo encomendas da data: ${dateFilter}`,
    });
  };

  const handleViewDetails = (request: RequestItem) => {
    setSelectedRequest(request);
    setViewDetailsOpen(true);
  };

  const handleApproveRequest = (requestId: number) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: "approved" } : req
    ));
    
    toast({
      title: "Encomenda Aprovada",
      description: `A encomenda #${requestId} foi aprovada com sucesso.`,
    });
  };

  const handleCancelRequest = (requestId: number) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId ? { ...req, status: "cancelled" } : req
    ));
    
    toast({
      title: "Encomenda Cancelada",
      description: `A encomenda #${requestId} foi cancelada.`,
    });
  };

  const handleMarkAsReady = (requestId: number) => {
    setSelectedRequest(requests.find(req => req.id === requestId) || null);
    setMarkAsReadyOpen(true);
  };

  const confirmMarkAsReady = () => {
    if (!selectedRequest) return;
    
    setRequests(prev => prev.map(req => 
      req.id === selectedRequest.id ? { ...req, status: "ready" } : req
    ));
    
    toast({
      title: "Encomenda Pronta",
      description: `A encomenda #${selectedRequest.id} foi marcada como pronta para retirada/entrega.`,
    });
    
    setMarkAsReadyOpen(false);
    setSelectedRequest(null);
  };

  const handleMarkAsDelivered = (requestId: number) => {
    setSelectedRequest(requests.find(req => req.id === requestId) || null);
    setMarkAsDeliveredOpen(true);
  };

  const confirmMarkAsDelivered = () => {
    if (!selectedRequest) return;
    
    setRequests(prev => prev.map(req => 
      req.id === selectedRequest.id ? { ...req, status: "delivered" } : req
    ));
    
    toast({
      title: "Encomenda Entregue",
      description: `A encomenda #${selectedRequest.id} foi marcada como entregue com sucesso.`,
    });
    
    setMarkAsDeliveredOpen(false);
    setSelectedRequest(null);
  };

  const handlePrintReceipt = (requestId: number) => {
    setSelectedRequest(requests.find(req => req.id === requestId) || null);
    setPrintReceiptOpen(true);
  };

  const confirmPrintReceipt = () => {
    if (!selectedRequest) return;
    
    toast({
      title: "Recibo Gerado",
      description: `O recibo da encomenda #${selectedRequest.id} foi enviado para impressão.`,
    });
    
    // Simulação de impressão (em um caso real, chamaria uma API de impressão)
    setTimeout(() => {
      toast({
        title: "Impressão Concluída",
        description: "O recibo foi impresso com sucesso.",
      });
    }, 2000);
    
    setPrintReceiptOpen(false);
    setSelectedRequest(null);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setDateFilter("");
    localStorage.removeItem('pharmacyRequestsFilter');
    
    toast({
      title: "Filtros Limpos",
      description: "Todos os filtros foram removidos.",
    });
  };

  const getStatusBadgeClass = (status: RequestStatus) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "approved":
        return "bg-blue-100 text-blue-800";
      case "ready":
        return "bg-purple-100 text-purple-800";
      case "delivered":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "";
    }
  };

  const getStatusLabel = (status: RequestStatus) => {
    switch (status) {
      case "pending":
        return "Pendente";
      case "approved":
        return "Aprovada";
      case "ready":
        return "Pronta";
      case "delivered":
        return "Entregue";
      case "cancelled":
        return "Cancelada";
      default:
        return "";
    }
  };

  // Filter requests based on search term and date
  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.patient.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          request.id.toString().includes(searchTerm);
                        
    const matchesDate = !dateFilter || request.date === dateFilter;
    
    return matchesSearch && matchesDate;
  });

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <PackageCheck className="h-6 w-6 mr-2 text-primary" />
            <h1 className="text-2xl font-bold">Encomendas de Clientes</h1>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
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
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="flex items-center flex-1 sm:flex-initial">
              <Calendar className="h-4 w-4 mr-2" />
              <Input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full sm:w-40 mr-2"
              />
            </div>
            <Button variant="outline" onClick={handleDateFilter}>
              Filtrar
            </Button>
            <Button variant="ghost" onClick={clearFilters}>
              Limpar
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Encomendas</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Paciente</TableHead>
                  <TableHead>Itens</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequests.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-4 text-muted-foreground">
                      Nenhuma encomenda encontrada
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell>#{request.id}</TableCell>
                      <TableCell>{request.date}</TableCell>
                      <TableCell>{request.patient}</TableCell>
                      <TableCell>{request.items}</TableCell>
                      <TableCell>R$ {request.total.toFixed(2)}</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadgeClass(request.status)}`}>
                          {getStatusLabel(request.status)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewDetails(request)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          
                          {/* Pending requests can be approved or cancelled */}
                          {request.status === "pending" && (
                            <>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleApproveRequest(request.id)}
                              >
                                <CheckCircle className="h-4 w-4 text-green-600" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleCancelRequest(request.id)}
                              >
                                <XCircle className="h-4 w-4 text-red-600" />
                              </Button>
                            </>
                          )}
                          
                          {/* Approved requests can be marked as ready */}
                          {request.status === "approved" && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleMarkAsReady(request.id)}
                            >
                              <CheckCircle className="h-4 w-4 text-purple-600" />
                            </Button>
                          )}
                          
                          {/* Ready requests can be marked as delivered */}
                          {request.status === "ready" && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleMarkAsDelivered(request.id)}
                            >
                              <Truck className="h-4 w-4 text-blue-600" />
                            </Button>
                          )}
                          
                          {/* Ready or delivered requests can have receipts printed */}
                          {(request.status === "ready" || request.status === "delivered") && (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handlePrintReceipt(request.id)}
                            >
                              <Printer className="h-4 w-4 text-gray-600" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* View Details Dialog */}
      <Dialog open={viewDetailsOpen} onOpenChange={setViewDetailsOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Detalhes da Encomenda #{selectedRequest?.id}</DialogTitle>
            <DialogDescription>
              Informações completas sobre a encomenda
            </DialogDescription>
          </DialogHeader>
          
          {selectedRequest && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Paciente</p>
                  <p>{selectedRequest.patient}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Data</p>
                  <p>{selectedRequest.date}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Status</p>
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadgeClass(selectedRequest.status)}`}>
                    {getStatusLabel(selectedRequest.status)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Total</p>
                  <p className="font-semibold">R$ {selectedRequest.total.toFixed(2)}</p>
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium text-gray-500 mb-2">Itens da Encomenda</p>
                <div className="border rounded-md overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Item</TableHead>
                        <TableHead>Quantidade</TableHead>
                        <TableHead>Preço</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedRequest && requestDetails[selectedRequest.id] ? (
                        requestDetails[selectedRequest.id].map((item) => (
                          <TableRow key={item.id}>
                            <TableCell>{item.name}</TableCell>
                            <TableCell>{item.quantity}</TableCell>
                            <TableCell>R$ {item.price.toFixed(2)}</TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={3} className="text-center py-4 text-muted-foreground">
                            Nenhum item encontrado
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Itens</p>
                  <p className="font-semibold">{selectedRequest.items}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Valor Total</p>
                  <p className="font-semibold">R$ {selectedRequest.total.toFixed(2)}</p>
                </div>
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button onClick={() => setViewDetailsOpen(false)}>Fechar</Button>
            {selectedRequest && selectedRequest.status === "ready" && (
              <Button onClick={() => {
                setViewDetailsOpen(false);
                handleMarkAsDelivered(selectedRequest.id);
              }}>
                Marcar como Entregue
              </Button>
            )}
            {selectedRequest && (selectedRequest.status === "ready" || selectedRequest.status === "delivered") && (
              <Button onClick={() => {
                setViewDetailsOpen(false);
                handlePrintReceipt(selectedRequest.id);
              }}>
                Imprimir Recibo
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Mark as Ready Dialog */}
      <Dialog open={markAsReadyOpen} onOpenChange={setMarkAsReadyOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Marcar como Pronta</DialogTitle>
            <DialogDescription>
              Você confirma que a encomenda #{selectedRequest?.id} está pronta para retirada/entrega?
            </DialogDescription>
          </DialogHeader>
          
          {selectedRequest && (
            <div className="py-4">
              <p className="mb-2"><strong>Paciente:</strong> {selectedRequest.patient}</p>
              <p className="mb-2"><strong>Total:</strong> R$ {selectedRequest.total.toFixed(2)}</p>
              <p><strong>Itens:</strong> {selectedRequest.items}</p>
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setMarkAsReadyOpen(false)}>Cancelar</Button>
            <Button onClick={confirmMarkAsReady}>Confirmar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Mark as Delivered Dialog */}
      <Dialog open={markAsDeliveredOpen} onOpenChange={setMarkAsDeliveredOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Marcar como Entregue</DialogTitle>
            <DialogDescription>
              Você confirma que a encomenda #{selectedRequest?.id} foi entregue ao cliente?
            </DialogDescription>
          </DialogHeader>
          
          {selectedRequest && (
            <div className="py-4">
              <p className="mb-2"><strong>Paciente:</strong> {selectedRequest.patient}</p>
              <p className="mb-2"><strong>Total:</strong> R$ {selectedRequest.total.toFixed(2)}</p>
              <p><strong>Itens:</strong> {selectedRequest.items}</p>
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setMarkAsDeliveredOpen(false)}>Cancelar</Button>
            <Button onClick={confirmMarkAsDelivered}>Confirmar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Print Receipt Dialog */}
      <Dialog open={printReceiptOpen} onOpenChange={setPrintReceiptOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Imprimir Recibo</DialogTitle>
            <DialogDescription>
              Imprimir recibo da encomenda #{selectedRequest?.id}?
            </DialogDescription>
          </DialogHeader>
          
          {selectedRequest && (
            <div className="py-4 border-t border-b my-4">
              <div className="text-center mb-4">
                <h3 className="font-bold text-lg">RECIBO DE ENTREGA</h3>
                <p className="text-sm text-gray-500">Farmácia MedControl</p>
              </div>
              
              <p className="mb-2"><strong>Encomenda:</strong> #{selectedRequest.id}</p>
              <p className="mb-2"><strong>Data:</strong> {selectedRequest.date}</p>
              <p className="mb-2"><strong>Paciente:</strong> {selectedRequest.patient}</p>
              <p className="mb-2"><strong>Itens:</strong> {selectedRequest.items}</p>
              <p className="mb-4"><strong>Valor Total:</strong> R$ {selectedRequest.total.toFixed(2)}</p>
              
              <div className="text-center mt-6 pt-4 border-t">
                <p className="text-sm">_______________________________</p>
                <p className="text-sm">Assinatura do cliente</p>
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setPrintReceiptOpen(false)}>Cancelar</Button>
            <Button onClick={confirmPrintReceipt}>Imprimir</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PharmacyRequests;
