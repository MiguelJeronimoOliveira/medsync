
import { useState } from "react";
import { PaperclipIcon, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";

interface MessageInputProps {
  onSendMessage: (message: string) => void;
}

const MessageInput = ({ onSendMessage }: MessageInputProps) => {
  const { toast } = useToast();
  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    onSendMessage(newMessage);
    toast({
      description: "Mensagem enviada.",
    });
    setNewMessage("");
  };

  const handleAttachment = () => {
    toast({
      title: "Anexar arquivo",
      description: "Funcionalidade de anexo será implementada em breve.",
    });
  };

  return (
    <div className="p-4 border-t flex items-center">
      <Button variant="outline" size="icon" className="mr-2" onClick={handleAttachment}>
        <PaperclipIcon className="h-4 w-4" />
      </Button>
      <Input
        placeholder="Digite sua mensagem..."
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
        className="flex-1"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSendMessage();
          }
        }}
      />
      <Button className="ml-2" onClick={handleSendMessage}>
        <Send className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default MessageInput;
