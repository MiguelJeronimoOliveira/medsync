
import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";

interface ChatContact {
  id: number;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  active: boolean;
  avatar?: string;
}

interface ContactListProps {
  contacts: ChatContact[];
  activeChat: number;
  onSelectChat: (contactId: number) => void;
}

const ContactList = ({ contacts, activeChat, onSelectChat }: ContactListProps) => {
  const [searchTerm, setSearchTerm] = useState("");

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <Card className="md:col-span-1 flex flex-col h-full">
      <CardHeader className="px-4 py-3">
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar paciente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
          />
        </div>
      </CardHeader>
      <CardContent className="p-0 flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              onClick={() => onSelectChat(contact.id)}
              className={`flex items-center p-4 border-b cursor-pointer hover:bg-gray-50 ${
                activeChat === contact.id ? "bg-gray-50" : ""
              }`}
            >
              <Avatar className="h-10 w-10 mr-3">
                {contact.avatar ? (
                  <AvatarImage src={contact.avatar} alt={contact.name} />
                ) : (
                  <AvatarFallback>{getInitials(contact.name)}</AvatarFallback>
                )}
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <p className="font-medium truncate">{contact.name}</p>
                  <span className="text-xs text-muted-foreground">{contact.time}</span>
                </div>
                <p className="text-sm text-muted-foreground truncate">{contact.lastMessage}</p>
              </div>
              {contact.unread > 0 && (
                <div className="ml-2 bg-primary text-primary-foreground text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center">
                  {contact.unread}
                </div>
              )}
            </div>
          ))}
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default ContactList;
