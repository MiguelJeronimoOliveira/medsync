
import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/components/ui/use-toast";

const Chat = () => {
  const { toast } = useToast();
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "Dr. Sarah Wilson",
      content: "Olá! Como posso ajudar você hoje?",
      timestamp: "10:30",
      isDoctor: true,
    },
    {
      id: 2,
      sender: "João Silva",
      content: "Doutora, estou com algumas dúvidas sobre a medicação prescrita.",
      timestamp: "10:31",
      isDoctor: false,
    },
    {
      id: 3,
      sender: "Dr. Sarah Wilson",
      content: "Claro! Pode me dizer qual medicação específica está com dúvida?",
      timestamp: "10:32",
      isDoctor: true,
    },
  ]);
  
  // Reference to scroll area to auto-scroll to bottom on new messages
  const scrollAreaRef = useRef(null);
  
  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (inputMessage.trim() === "") return;
    
    // Get current time
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const currentTime = `${hours}:${minutes}`;
    
    // Create new message
    const newMessage = {
      id: messages.length + 1,
      sender: "João Silva",
      content: inputMessage,
      timestamp: currentTime,
      isDoctor: false,
    };
    
    // Add message to list
    setMessages([...messages, newMessage]);
    
    // Clear input
    setInputMessage("");
    
    // Simulate doctor response after a delay
    setTimeout(() => {
      const doctorResponse = {
        id: messages.length + 2,
        sender: "Dr. Sarah Wilson",
        content: generateDoctorResponse(inputMessage),
        timestamp: `${hours}:${(parseInt(minutes) + 1).toString().padStart(2, '0')}`,
        isDoctor: true,
      };
      
      setMessages(prev => [...prev, doctorResponse]);
      
      toast({
        title: "Nova mensagem",
        description: "Dr. Sarah Wilson respondeu sua mensagem",
      });
    }, 2000);
  };

  // Function to generate a contextual response based on the user's message
  const generateDoctorResponse = (userMessage: string) => {
    const lowerCaseMessage = userMessage.toLowerCase();
    
    if (lowerCaseMessage.includes("dor") || lowerCaseMessage.includes("doe")) {
      return "Poderia descrever a dor mais detalhadamente? Onde está localizada e há quanto tempo está sentindo?";
    } else if (lowerCaseMessage.includes("medicação") || lowerCaseMessage.includes("remédio") || lowerCaseMessage.includes("medicamento")) {
      return "Sobre qual medicação você tem dúvidas? Lembre-se de tomar conforme prescrito e observar qualquer efeito colateral.";
    } else if (lowerCaseMessage.includes("consulta") || lowerCaseMessage.includes("agendar")) {
      return "Você pode agendar uma nova consulta diretamente pelo aplicativo na seção de agendamento. Temos horários disponíveis na próxima semana.";
    } else if (lowerCaseMessage.includes("exame") || lowerCaseMessage.includes("resultado")) {
      return "Seus exames recentes foram adicionados ao sistema. Gostaria que eu explicasse algum resultado específico?";
    } else {
      return "Estou analisando sua questão. Poderia fornecer mais detalhes para que eu possa ajudá-lo melhor?";
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm min-h-[600px] flex flex-col animate-fade-in">
          {/* Chat Header */}
          <div className="p-4 border-b">
            <div className="flex items-center space-x-4">
              <Avatar>
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback>SW</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-semibold">Dra. Sarah Wilson</h2>
                <p className="text-sm text-gray-500">Cardiologista</p>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.isDoctor ? "justify-start" : "justify-end"
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.isDoctor
                        ? "bg-gray-100"
                        : "bg-primary text-primary-foreground"
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <span className="text-xs mt-1 block opacity-70">
                      {message.timestamp}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Message Input */}
          <div className="p-4 border-t">
            <div className="flex space-x-2">
              <Input
                placeholder="Digite sua mensagem..."
                className="flex-1"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyPress}
              />
              <Button size="icon" onClick={handleSendMessage}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
