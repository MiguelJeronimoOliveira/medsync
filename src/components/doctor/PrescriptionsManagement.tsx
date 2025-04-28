
import { Link } from "react-router-dom";
import { FileText, AlertCircle, BookOpen } from "lucide-react";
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

const PrescriptionsManagement = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Gestão de Receitas</CardTitle>
        <CardDescription>
          Acompanhe e gerencie as receitas emitidas
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-medium">Resumo</h3>
            <Link to="/medico/receitas">
              <Button>
                <FileText className="h-4 w-4 mr-2" />
                Nova Receita
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <FileText className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <div className="text-2xl font-bold">125</div>
                  <p className="text-sm text-muted-foreground">
                    Receitas Emitidas
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <AlertCircle className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
                  <div className="text-2xl font-bold">2</div>
                  <p className="text-sm text-muted-foreground">
                    Pendentes
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <BookOpen className="h-8 w-8 mx-auto mb-2 text-green-500" />
                  <div className="text-2xl font-bold">18</div>
                  <p className="text-sm text-muted-foreground">
                    Este Mês
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <h3 className="text-lg font-medium mt-6">Receitas Recentes</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Paciente</TableHead>
                <TableHead>Medicamento</TableHead>
                <TableHead>Data de Emissão</TableHead>
                <TableHead>Validade</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Maria Silva</TableCell>
                <TableCell>Losartana 50mg</TableCell>
                <TableCell>20/04/2024</TableCell>
                <TableCell>20/07/2024</TableCell>
                <TableCell>
                  <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-green-100 text-green-800">
                    Ativa
                  </span>
                </TableCell>
                <TableCell>
                  <Button variant="outline" size="sm">
                    Visualizar
                  </Button>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">João Santos</TableCell>
                <TableCell>Atenolol 50mg</TableCell>
                <TableCell>19/04/2024</TableCell>
                <TableCell>19/07/2024</TableCell>
                <TableCell>
                  <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-green-100 text-green-800">
                    Ativa
                  </span>
                </TableCell>
                <TableCell>
                  <Button variant="outline" size="sm">
                    Visualizar
                  </Button>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Ana Oliveira</TableCell>
                <TableCell>Fluoxetina 20mg</TableCell>
                <TableCell>18/04/2024</TableCell>
                <TableCell>18/05/2024</TableCell>
                <TableCell>
                  <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-green-100 text-green-800">
                    Ativa
                  </span>
                </TableCell>
                <TableCell>
                  <Button variant="outline" size="sm">
                    Visualizar
                  </Button>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Pedro Alves</TableCell>
                <TableCell>Metformina 850mg</TableCell>
                <TableCell>15/04/2024</TableCell>
                <TableCell>15/07/2024</TableCell>
                <TableCell>
                  <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-green-100 text-green-800">
                    Ativa
                  </span>
                </TableCell>
                <TableCell>
                  <Button variant="outline" size="sm">
                    Visualizar
                  </Button>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default PrescriptionsManagement;
