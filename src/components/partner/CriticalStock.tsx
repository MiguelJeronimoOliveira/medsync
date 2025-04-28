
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

const CriticalStock = () => {
  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle>Estoque Crítico</CardTitle>
        <CardDescription>
          Medicamentos com estoque baixo
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Medicamento</TableHead>
              <TableHead>Código</TableHead>
              <TableHead>Disponível</TableHead>
              <TableHead>Mínimo</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">Dipirona 500mg</TableCell>
              <TableCell>DIP-500</TableCell>
              <TableCell className="text-red-500">5</TableCell>
              <TableCell>20</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Amoxicilina 500mg</TableCell>
              <TableCell>AMX-500</TableCell>
              <TableCell className="text-red-500">8</TableCell>
              <TableCell>15</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Paracetamol 750mg</TableCell>
              <TableCell>PCM-750</TableCell>
              <TableCell className="text-red-500">10</TableCell>
              <TableCell>25</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Loratadina 10mg</TableCell>
              <TableCell>LRT-10</TableCell>
              <TableCell className="text-yellow-500">12</TableCell>
              <TableCell>15</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Omeprazol 20mg</TableCell>
              <TableCell>OMP-20</TableCell>
              <TableCell className="text-yellow-500">14</TableCell>
              <TableCell>20</TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <div className="mt-4 text-right">
          <Link to="/farmacia/estoque">
            <Button variant="ghost" size="sm">
              Ver estoque completo
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default CriticalStock;
