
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
import { ClipboardList, Plus, Search, Eye, CheckCircle, XCircle } from "lucide-react";
import { Input } from "@/components/ui/input";

const PharmacyOrders = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");

  // Dados de exemplo
  const orders = [
    { id: 1, date: "24/04/2024", supplier: "Distribuidora MedPlus", items: 5, total: 2500.00, status: "pending" },
    { id: 2, date: "22/04/2024", supplier: "Farma Distribuidora", items: 3, total: 1200.00, status: "received" },
    { id: 3, date: "20/04/2024", supplier: "MedDistrib", items: 8, total: 3600.00, status: "received" },
    { id: 4, date: "15/04/2024", supplier: "Distribuidora MedPlus", items: 2, total: 780.00, status: "cancelled" },
  ];

  const handleNewOrder = () => {
    toast({
      title: "Novo Pedido",
      description: "Formulário de novo pedido aberto.",
    });
  };

  const handleReceiveOrder = (orderId: number) => {
    toast({
      title: "Pedido Recebido",
      description: `O pedido #${orderId} foi marcado como recebido.`,
    });
  };

  const handleCancelOrder = (orderId: number) => {
    toast({
      title: "Pedido Cancelado",
      description: `O pedido #${orderId} foi cancelado.`,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <ClipboardList className="h-6 w-6 mr-2 text-primary" />
            <h1 className="text-2xl font-bold">Pedidos a Fornecedores</h1>
          </div>
          <Button onClick={handleNewOrder}>
            <Plus className="h-4 w-4 mr-2" />
            Novo Pedido
          </Button>
        </div>

        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center w-full max-w-md">
            <Input
              placeholder="Buscar pedido..."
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
            <CardTitle>Histórico de Pedidos</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Fornecedor</TableHead>
                  <TableHead>Itens</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell>#{order.id}</TableCell>
                    <TableCell>{order.date}</TableCell>
                    <TableCell>{order.supplier}</TableCell>
                    <TableCell>{order.items}</TableCell>
                    <TableCell>R$ {order.total.toFixed(2)}</TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        order.status === "received" 
                          ? "bg-green-100 text-green-800" 
                          : order.status === "pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}>
                        {order.status === "received" 
                          ? "Recebido" 
                          : order.status === "pending" 
                          ? "Pendente" 
                          : "Cancelado"}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        {order.status === "pending" && (
                          <>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleReceiveOrder(order.id)}
                            >
                              <CheckCircle className="h-4 w-4 text-green-600" />
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleCancelOrder(order.id)}
                            >
                              <XCircle className="h-4 w-4 text-red-600" />
                            </Button>
                          </>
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
  );
};

export default PharmacyOrders;
