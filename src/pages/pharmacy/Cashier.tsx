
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
import { DollarSign, Download, BarChart4, Printer, Plus, Lock, LockOpen, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const PharmacyCashier = () => {
  const { toast } = useToast();
  const [isCashierOpen, setIsCashierOpen] = useState(false);
  const [openCashierDialog, setOpenCashierDialog] = useState(false);
  const [initialAmount, setInitialAmount] = useState("");
  
  // Dados de exemplo
  const transactions = [
    { id: 1, date: "24/04/2024", type: "Venda", description: "Venda #1234", value: 87.90, method: "Cartão" },
    { id: 2, date: "24/04/2024", type: "Venda", description: "Venda #1235", value: 45.60, method: "Dinheiro" },
    { id: 3, date: "24/04/2024", type: "Despesa", description: "Pagamento Fornecedor", value: -1200.00, method: "Transferência" },
    { id: 4, date: "23/04/2024", type: "Venda", description: "Venda #1233", value: 120.50, method: "Pix" },
  ];

  const handleOpenCashier = () => {
    setOpenCashierDialog(true);
  };
  
  const handleConfirmOpenCashier = () => {
    setIsCashierOpen(true);
    setOpenCashierDialog(false);
    toast({
      title: "Caixa Aberto",
      description: "O caixa foi aberto com sucesso com o valor inicial de R$ " + (initialAmount || "0,00"),
    });
  };
  
  const handleCloseCashier = () => {
    setIsCashierOpen(false);
    toast({
      title: "Fechamento de Caixa",
      description: "O caixa foi fechado com sucesso.",
    });
  };

  const handleNewTransaction = () => {
    toast({
      title: "Nova Transação",
      description: "Registre uma nova transação no caixa.",
    });
  };

  const handlePrintReport = () => {
    toast({
      title: "Relatório de Caixa",
      description: "O relatório foi enviado para impressão.",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <DollarSign className="h-6 w-6 mr-2 text-primary" />
            <h1 className="text-2xl font-bold">Caixa</h1>
            {!isCashierOpen && <Lock className="ml-2 h-5 w-5 text-red-500" />}
            {isCashierOpen && <LockOpen className="ml-2 h-5 w-5 text-green-500" />}
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={handlePrintReport}
              disabled={!isCashierOpen}
            >
              <Printer className="h-4 w-4 mr-2" />
              Imprimir Relatório
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleCloseCashier}
              disabled={!isCashierOpen}
            >
              Fechar Caixa
            </Button>
            <Button 
              onClick={handleOpenCashier}
              disabled={isCashierOpen}
            >
              {isCashierOpen ? (
                <>
                  <Check className="h-4 w-4 mr-2" />
                  Caixa Aberto
                </>
              ) : (
                <>
                  <LockOpen className="h-4 w-4 mr-2" />
                  Abrir Caixa
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card className={!isCashierOpen ? "opacity-70" : ""}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Saldo Atual</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ 3.546,80</div>
              <p className="text-xs text-muted-foreground">
                Atualizado em 24/04/2024 - 15:30
              </p>
            </CardContent>
          </Card>
          
          <Card className={!isCashierOpen ? "opacity-70" : ""}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Entradas Hoje</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">R$ 254,00</div>
              <p className="text-xs text-muted-foreground">
                8 transações
              </p>
            </CardContent>
          </Card>
          
          <Card className={!isCashierOpen ? "opacity-70" : ""}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Saídas Hoje</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">R$ 1.200,00</div>
              <p className="text-xs text-muted-foreground">
                1 transação
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center">
            <h2 className="text-lg font-semibold">Transações Recentes</h2>
          </div>
          <Button 
            onClick={handleNewTransaction}
            disabled={!isCashierOpen}
          >
            <Plus className="h-4 w-4 mr-2" />
            Nova Transação
          </Button>
        </div>

        <Card className={!isCashierOpen ? "opacity-70" : ""}>
          <CardContent className="p-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Data</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Descrição</TableHead>
                  <TableHead>Método</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>{transaction.date}</TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        transaction.type === "Venda" 
                          ? "bg-green-100 text-green-800" 
                          : "bg-red-100 text-red-800"
                      }`}>
                        {transaction.type}
                      </span>
                    </TableCell>
                    <TableCell>{transaction.description}</TableCell>
                    <TableCell>{transaction.method}</TableCell>
                    <TableCell className={transaction.value < 0 ? "text-red-600" : "text-green-600"}>
                      R$ {Math.abs(transaction.value).toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" disabled={!isCashierOpen}>
                          <Printer className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" disabled={!isCashierOpen}>
                          Detalhes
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

      {/* Dialog para abrir o caixa */}
      <Dialog open={openCashierDialog} onOpenChange={setOpenCashierDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Abrir Caixa</DialogTitle>
            <DialogDescription>
              Informe o valor inicial do caixa para começar as operações.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <label htmlFor="amount" className="text-sm font-medium">
                Valor Inicial (R$)
              </label>
              <Input
                id="amount"
                type="text"
                value={initialAmount}
                onChange={(e) => setInitialAmount(e.target.value)}
                placeholder="0,00"
                className="col-span-3"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpenCashierDialog(false)}>
              Cancelar
            </Button>
            <Button onClick={handleConfirmOpenCashier}>
              Confirmar e Abrir Caixa
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PharmacyCashier;
