
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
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

const InventoryOverview = () => {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total de Produtos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,248</div>
            <p className="text-xs text-muted-foreground">
              Em 32 categorias diferentes
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Produtos em Estoque Crítico</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">24</div>
            <p className="text-xs text-muted-foreground">
              Necessitam reposição imediata
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Valor Total do Estoque</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">R$ 248.750,00</div>
            <p className="text-xs text-muted-foreground">
              Baseado no preço de custo
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Produtos Mais Vendidos</CardTitle>
          <CardDescription>
            Top 5 produtos por quantidade vendida
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produto</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Qtd. Vendida</TableHead>
                <TableHead>Estoque Atual</TableHead>
                <TableHead>Receita</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Dipirona 500mg</TableCell>
                <TableCell>Analgésicos</TableCell>
                <TableCell>248</TableCell>
                <TableCell>85</TableCell>
                <TableCell>R$ 2.480,00</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Losartana 50mg</TableCell>
                <TableCell>Anti-hipertensivos</TableCell>
                <TableCell>214</TableCell>
                <TableCell>124</TableCell>
                <TableCell>R$ 3.210,00</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Omeprazol 20mg</TableCell>
                <TableCell>Antiácidos</TableCell>
                <TableCell>189</TableCell>
                <TableCell>76</TableCell>
                <TableCell>R$ 2.835,00</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Atenolol 50mg</TableCell>
                <TableCell>Cardiovasculares</TableCell>
                <TableCell>167</TableCell>
                <TableCell>92</TableCell>
                <TableCell>R$ 1.670,00</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Metformina 850mg</TableCell>
                <TableCell>Antidiabéticos</TableCell>
                <TableCell>145</TableCell>
                <TableCell>113</TableCell>
                <TableCell>R$ 2.175,00</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <div className="mt-4 text-right">
            <Link to="/farmacia/produtos">
              <Button variant="ghost" size="sm">
                Ver todos os produtos
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default InventoryOverview;
