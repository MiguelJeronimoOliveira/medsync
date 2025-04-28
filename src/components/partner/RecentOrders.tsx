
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

const RecentOrders = () => {
  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle>Pedidos Recentes</CardTitle>
        <CardDescription>
          Últimos 5 pedidos recebidos
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pedido</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Valor</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">#8752</TableCell>
              <TableCell>Maria Silva</TableCell>
              <TableCell>
                <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-yellow-100 text-yellow-800">
                  Pendente
                </span>
              </TableCell>
              <TableCell>R$ 132,50</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">#8751</TableCell>
              <TableCell>João Santos</TableCell>
              <TableCell>
                <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-blue-100 text-blue-800">
                  Em preparo
                </span>
              </TableCell>
              <TableCell>R$ 89,90</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">#8750</TableCell>
              <TableCell>Ana Oliveira</TableCell>
              <TableCell>
                <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-green-100 text-green-800">
                  Entregue
                </span>
              </TableCell>
              <TableCell>R$ 215,00</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">#8749</TableCell>
              <TableCell>Pedro Alves</TableCell>
              <TableCell>
                <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-green-100 text-green-800">
                  Entregue
                </span>
              </TableCell>
              <TableCell>R$ 56,75</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">#8748</TableCell>
              <TableCell>Carla Souza</TableCell>
              <TableCell>
                <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-green-100 text-green-800">
                  Entregue
                </span>
              </TableCell>
              <TableCell>R$ 178,20</TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <div className="mt-4 text-right">
          <Link to="/farmacia/pedidos">
            <Button variant="ghost" size="sm">
              Ver todos
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentOrders;
