
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const RecentMessages = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Mensagens Recentes</CardTitle>
        <CardDescription>
          De pacientes e colegas
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center p-3 rounded-lg border hover:bg-gray-50 transition-colors">
            <div className="bg-blue-100 rounded-full p-2 mr-4">
              <MessageCircle className="h-5 w-5 text-blue-700" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium">Maria Silva</h4>
              <p className="text-sm text-muted-foreground">Gostaria de tirar uma dúvida sobre...</p>
            </div>
            <div className="text-xs text-muted-foreground">
              13:45
            </div>
          </div>
          <div className="flex items-center p-3 rounded-lg border hover:bg-gray-50 transition-colors">
            <div className="bg-blue-100 rounded-full p-2 mr-4">
              <MessageCircle className="h-5 w-5 text-blue-700" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium">Dr. Carlos (Cardiologia)</h4>
              <p className="text-sm text-muted-foreground">Sobre o encaminhamento do paciente...</p>
            </div>
            <div className="text-xs text-muted-foreground">
              10:23
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="border-t pt-4">
        <Link to="/medico/chat" className="w-full">
          <Button variant="outline" className="w-full">
            Ver todas as mensagens
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default RecentMessages;
