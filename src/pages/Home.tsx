
import React from 'react';
import { 
  Activity, 
  Calendar, 
  Pill, 
  MessageCircle, 
  UserCheck 
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Home: React.FC = () => {
  const quickActions = [
    { 
      icon: Calendar, 
      title: "Próximas Consultas", 
      description: "Visualize seus agendamentos",
      color: "bg-blue-50"
    },
    { 
      icon: Pill, 
      title: "Medicamentos", 
      description: "Seus medicamentos atuais",
      color: "bg-green-50"
    },
    { 
      icon: Activity, 
      title: "Saúde", 
      description: "Seu histórico médico",
      color: "bg-purple-50"
    },
    { 
      icon: MessageCircle, 
      title: "Comunicação", 
      description: "Mensagens e notificações",
      color: "bg-orange-50"
    },
    { 
      icon: UserCheck, 
      title: "Perfil", 
      description: "Dados e configurações",
      color: "bg-red-50"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Bem-vindo, Usuário</h1>
        <p className="text-muted-foreground">Aqui está um resumo do seu dia</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {quickActions.map((action, index) => (
          <Card 
            key={index} 
            className={`hover:shadow-md transition-shadow ${action.color}`}
          >
            <CardHeader className="pb-2">
              <action.icon className="h-6 w-6 text-primary" />
            </CardHeader>
            <CardContent>
              <CardTitle className="text-sm">{action.title}</CardTitle>
              <p className="text-xs text-muted-foreground">{action.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Próximas Consultas</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Nenhuma consulta agendada</p>
            <Button variant="outline" className="mt-4 w-full">
              Agendar Consulta
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Medicamentos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Nenhum medicamento atual</p>
            <Button variant="outline" className="mt-4 w-full">
              Ver Prescrições
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Home;
