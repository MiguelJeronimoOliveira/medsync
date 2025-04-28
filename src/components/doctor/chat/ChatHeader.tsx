
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

interface ChatHeaderProps {
  contactName: string;
}

const ChatHeader = ({ contactName }: ChatHeaderProps) => {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <CardHeader className="px-6 py-4 border-b">
      <div className="flex items-center">
        <Avatar className="h-9 w-9 mr-3">
          <AvatarFallback>{contactName ? getInitials(contactName) : ""}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="text-base">{contactName}</CardTitle>
          <CardDescription className="text-xs">Online</CardDescription>
        </div>
      </div>
    </CardHeader>
  );
};

export default ChatHeader;
