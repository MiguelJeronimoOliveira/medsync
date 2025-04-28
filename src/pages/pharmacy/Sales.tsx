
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
import { ShoppingCart, BarChart, Download, Calendar, Filter, Eye } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type SaleStatus = "completed" | "canceled";

interface Sale {
  id: number;
  date: string;
  customer: string;
  items: number;
  total: number;
  payment: string;
  status: SaleStatus;
}

const PharmacySales = () => {
  const { toast } = useToast();
  const [dateRange, setDateRange] = useState({ start: "2024-04-01", end: "2024-04-30" });
  const [viewDetailsOpen, setViewDetailsOpen] = useState(false);
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  // Dados de exemplo
  const [sales, setSales] = useState<Sale[]>([
    { id: 1, date: "24/04/2024", customer: "Maria Silva", items: 3, total: 87.90, payment: "Cartão", status: "completed" },
    { id: 2, date: "24/04/2024", customer: "João Santos", items: 1, total: 45.60, payment: "Dinheiro", status: "completed" },
    { id: 3, date: "23/04/2024", customer: "Pedro Oliveira", items: 5, total: 120.50, payment: "Pix", status: "completed" },
    { id: 4, date: "23/04/2024", customer: "Ana Costa", items: 2, total: 65.80, payment: "Cartão", status: "canceled" },
  ]);

  const handleNewSale = () => {
    toast({
      title: "Nova Venda",
      description: "PDV aberto para registrar nova venda.",
    });
    // In a real app, this would navigate to a POS/PDV screen
  };

  const handleGenerateReport = () => {
    setIsExporting(true);
    
    // Simulate report generation
    setTimeout(() => {
      toast({
        title: "Relatório de Vendas",
        description: "Relatório gerado com sucesso.",
      });
      setIsExporting(false);
    }, 1500);
  };

  const handleViewDetails = (sale: Sale) => {
    setSelectedSale(sale);
    setViewDetailsOpen(true);
  };

  const handleFilter = () => {
    toast({
      title: "Filtro Aplicado",
      description: `Exibindo vendas de ${dateRange.start} até ${dateRange.end}`,
    });
  };

  // Calculate sales metrics for cards
  const totalSales = sales.reduce((sum, sale) => sum + (sale.status === "completed" ? sale.total : 0), 0);
  const completedSales = sales.filter(sale => sale.status === "completed");
  const totalItems = completedSales.reduce((sum, sale) => sum + sale.items, 0);
  const averageTicket = completedSales.length > 0 ? totalSales / completedSales.length : 0;

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <ShoppingCart className="h-6 w-6 mr-2 text-primary" />
            <h1 className="text-2xl font-bold">Vendas</h1>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={handleGenerateReport}
              disabled={isExporting}
            >
              {isExporting ? (
                <>Exportando...</>
              ) : (
                <>
                  <Download className="h-4 w-4 mr-2" />
                  Exportar
                </>
              )}
            </Button>
            <Button onClick={handleNewSale}>
              <ShoppingCart className="h-4 w-4 mr-2" />
              Nova Venda
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total de Vendas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ {totalSales.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                {completedSales.length} vendas realizadas
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Ticket Médio</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ {averageTicket.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                +5% em relação ao mês anterior
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Itens Vendidos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalItems}</div>
              <p className="text-xs text-muted-foreground">
                Média de {(totalItems / completedSales.length).toFixed(2)} itens por venda
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-between items-center mb-6">
          <div className="text-lg font-semibold">Histórico de Vendas</div>
          <div className="flex items-center gap-2">
            <Input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
              className="w-40"
            />
            <span>até</span>
            <Input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
              className="w-40"
            />
            <Button variant="outline" onClick={handleFilter}>
              <Filter className="h-4 w-4 mr-2" />
              Filtrar
            </Button>
          </div>
        </div>

        <Card>
          <CardContent className="p-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Itens</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Pagamento</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sales.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-4 text-muted-foreground">
                      Nenhuma venda encontrada
                    </TableCell>
                  </TableRow>
                ) : (
                  sales.map((sale) => (
                    <TableRow key={sale.id}>
                      <TableCell>#{sale.id}</TableCell>
                      <TableCell>{sale.date}</TableCell>
                      <TableCell>{sale.customer}</TableCell>
                      <TableCell>{sale.items}</TableCell>
                      <TableCell>R$ {sale.total.toFixed(2)}</TableCell>
                      <TableCell>{sale.payment}</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          sale.status === "completed" 
                            ? "bg-green-100 text-green-800" 
                            : "bg-red-100 text-red-800"
                        }`}>
                          {sale.status === "completed" ? "Concluída" : "Cancelada"}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewDetails(sale)}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Detalhes
                        </Button>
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
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Detalhes da Venda #{selectedSale?.id}</DialogTitle>
            <DialogDescription>
              Informações completas sobre a venda
            </DialogDescription>
          </DialogHeader>
          
          {selectedSale && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Cliente</p>
                  <p>{selectedSale.customer}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Data</p>
                  <p>{selectedSale.date}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Status</p>
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    selectedSale.status === "completed" 
                      ? "bg-green-100 text-green-800" 
                      : "bg-red-100 text-red-800"
                  }`}>
                    {selectedSale.status === "completed" ? "Concluída" : "Cancelada"}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Forma de Pagamento</p>
                  <p>{selectedSale.payment}</p>
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium text-gray-500 mb-2">Itens da Venda</p>
                <div className="border rounded-md p-3 bg-gray-50">
                  <p className="text-sm text-gray-700">Esta venda contém {selectedSale.items} itens.</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Valor total: <span className="font-semibold">R$ {selectedSale.total.toFixed(2)}</span>
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Os detalhes dos produtos estão disponíveis no sistema central.
                  </p>
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium text-gray-500 mb-2">Informações Adicionais</p>
                <div className="border rounded-md p-3 bg-gray-50">
                  <p className="text-sm text-gray-700">
                    Vendedor: Admin
                  </p>
                  <p className="text-sm text-gray-700">
                    Horário: 15:30
                  </p>
                </div>
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button onClick={() => setViewDetailsOpen(false)}>Fechar</Button>
            <Button variant="outline">Imprimir Recibo</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PharmacySales;
