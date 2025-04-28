
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { MessageSquare } from "lucide-react";
import DoctorNavigation from "@/components/DoctorNavigation";
import ContactList from "@/components/doctor/chat/ContactList";
import MessageList from "@/components/doctor/chat/MessageList";
import MessageInput from "@/components/doctor/chat/MessageInput";
import ChatHeader from "@/components/doctor/chat/ChatHeader";

interface Message {
  id: number;
  content: string;
  sender: "doctor" | "patient";
  timestamp: string;
}

interface ChatContact {
  id: number;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  active: boolean;
  avatar?: string;
}

const DoctorChat = () => {
  const { toast } = useToast();
  const [activeChat, setActiveChat] = useState<number>(1);

  const contacts: ChatContact[] = [
    { id: 1, name: "Maria Silva", lastMessage: "Ok, doutor. Obrigada pelas orientações.", time: "10:30", unread: 0, active: true },
    { id: 2, name: "João Santos", lastMessage: "A medicação está ajudando bastante.", time: "Ontem", unread: 2, active: false },
    { id: 3, name: "Pedro Oliveira", lastMessage: "Quando devo voltar para consulta?", time: "Ontem", unread: 0, active: false },
    { id: 4, name: "Ana Costa", lastMessage: "Ainda estou com dor de cabeça.", time: "22/04", unread: 0, active: false },
    { id: 5, name: "Carlos Mendes", lastMessage: "Obrigado por me atender.", time: "20/04", unread: 0, active: false },
  ];

  const chatHistory: Record<number, Message[]> = {
    1: [
      { id: 1, content: "Olá, Dra. Como está?", sender: "patient", timestamp: "10:15" },
      { id: 2, content: "Olá Maria, estou bem! Como posso ajudá-la hoje?", sender: "doctor", timestamp: "10:16" },
      { id: 3, content: "Estou seguindo o tratamento que me prescreveu, mas ainda tenho dúvidas sobre os horários dos medicamentos.", sender: "patient", timestamp: "10:18" },
      { id: 4, content: "Claro, a Dipirona deve ser tomada a cada 6 horas em caso de dor, e o Ibuprofeno deve ser tomado após as refeições, 2 vezes ao dia.", sender: "doctor", timestamp: "10:20" },
      { id: 5, content: "Ok, doutor. Obrigada pelas orientações.", sender: "patient", timestamp: "10:30" },
    ],
    2: [
      { id: 1, content: "Olá, Doutor. Iniciei o tratamento ontem.", sender: "patient", timestamp: "Ontem" },
      { id: 2, content: "Excelente, João! Como está se sentindo?", sender: "doctor", timestamp: "Ontem" },
      { id: 3, content: "A medicação está ajudando bastante.", sender: "patient", timestamp: "Ontem" },
    ],
  };

  const handleSelectChat = (contactId: number) => {
    setActiveChat(contactId);
  };

  const handleSendMessage = (message: string) => {
    // In a real app, this would send the message to a backend
    // and then update the chat history
    toast({
      description: "Mensagem enviada.",
    });
  };

  const getCurrentChatMessages = () => {
    return chatHistory[activeChat] || [];
  };

  const activeContactName = contacts.find((contact) => contact.id === activeChat)?.name || "";

  return (
    <div className="min-h-screen bg-gray-50">
      <DoctorNavigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <div className="flex items-center mb-6">
          <MessageSquare className="h-6 w-6 mr-2 text-primary" />
          <h1 className="text-2xl font-bold">Chat com Pacientes</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-240px)]">
          <ContactList 
            contacts={contacts} 
            activeChat={activeChat} 
            onSelectChat={handleSelectChat} 
          />

          <Card className="md:col-span-2 flex flex-col h-full">
            <ChatHeader contactName={activeContactName} />
            <CardContent className="p-0 flex-1 flex flex-col">
              <MessageList messages={getCurrentChatMessages()} />
              <MessageInput onSendMessage={handleSendMessage} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DoctorChat;
