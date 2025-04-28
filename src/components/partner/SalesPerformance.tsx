
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const SalesPerformance = () => {
  // Sample data for the chart
  const data = [
    { name: 'Seg', vendas: 4000 },
    { name: 'Ter', vendas: 3000 },
    { name: 'Qua', vendas: 5000 },
    { name: 'Qui', vendas: 2780 },
    { name: 'Sex', vendas: 4890 },
    { name: 'Sab', vendas: 3390 },
    { name: 'Dom', vendas: 2500 },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Desempenho de Vendas</CardTitle>
        <CardDescription>
          Vendas dos últimos 7 dias
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => [`R$ ${value}`, 'Vendas']} />
              <Legend />
              <Bar dataKey="vendas" fill="#4f46e5" name="Vendas (R$)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default SalesPerformance;
