
import { useState } from "react";
import { Link } from "react-router-dom";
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
  ShoppingBag,
  Package,
  Truck,
  Users,
  Calendar,
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Pill,
  Archive,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PharmacyNavigation from "@/components/PharmacyNavigation";

const PharmacyDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-gray-50">
      <PharmacyNavigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Dashboard da Farmácia</h1>
          <p className="text-gray-500">Controle geral da sua farmácia</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Vendas Hoje
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ 2.350,00</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-green-500 font-medium">+12%</span> desde ontem
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Pedidos Pendentes
              </CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">14</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
                <span className="text-red-500 font-medium">-2</span> desde ontem
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Estoque Baixo
              </CardTitle>
              <Archive className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5</div>
              <p className="text-xs text-muted-foreground">
                Medicamentos para repor
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Entregas Hoje
              </CardTitle>
              <Truck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-green-500 font-medium">+3</span> desde ontem
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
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

          <Card>
            <CardHeader>
              <CardTitle>Medicamentos com Estoque Baixo</CardTitle>
              <CardDescription>
                Itens que precisam ser repostos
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
        </div>

        <div className="grid grid-cols-1 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Ações Rápidas</CardTitle>
              <CardDescription>
                Acesse rapidamente as funcionalidades principais
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Link to="/farmacia/pedidos">
                  <Card className="hover:bg-gray-50 transition-colors cursor-pointer h-full">
                    <CardContent className="flex flex-col items-center justify-center pt-6">
                      <Package className="h-10 w-10 text-primary mb-2" />
                      <h3 className="font-medium text-center">Gerenciar Pedidos</h3>
                    </CardContent>
                  </Card>
                </Link>
                <Link to="/farmacia/estoque">
                  <Card className="hover:bg-gray-50 transition-colors cursor-pointer h-full">
                    <CardContent className="flex flex-col items-center justify-center pt-6">
                      <Archive className="h-10 w-10 text-primary mb-2" />
                      <h3 className="font-medium text-center">Controle de Estoque</h3>
                    </CardContent>
                  </Card>
                </Link>
                <Link to="/farmacia/produtos">
                  <Card className="hover:bg-gray-50 transition-colors cursor-pointer h-full">
                    <CardContent className="flex flex-col items-center justify-center pt-6">
                      <Pill className="h-10 w-10 text-primary mb-2" />
                      <h3 className="font-medium text-center">Cadastro de Produtos</h3>
                    </CardContent>
                  </Card>
                </Link>
                <Link to="/farmacia/vendas">
                  <Card className="hover:bg-gray-50 transition-colors cursor-pointer h-full">
                    <CardContent className="flex flex-col items-center justify-center pt-6">
                      <DollarSign className="h-10 w-10 text-primary mb-2" />
                      <h3 className="font-medium text-center">Relatório de Vendas</h3>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PharmacyDashboard;
