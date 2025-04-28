
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  CalendarClock,
  FileText,
  Pill,
  User,
  MessageCircle,
} from "lucide-react";

const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  const links = [
    { path: "/", text: "Consultas", icon: CalendarClock },
    { path: "/receitas", text: "Receitas", icon: FileText },
    { path: "/farmacias", text: "Farmácias", icon: Pill },
    { path: "/medicamentos-reservados", text: "Reservados", icon: Pill },
    { path: "/chat", text: "Chat", icon: MessageCircle },
    { path: "/perfil", text: "Perfil", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe md:top-0 md:bottom-auto z-50">
      <div className="flex justify-around items-center h-16">
        {links.map(({ path, text, icon: Icon }) => (
          <Link
            key={path}
            to={path}
            className={`flex flex-col items-center justify-center w-full h-full text-sm ${
              isActive(path)
                ? "text-primary"
                : "text-gray-500 hover:text-gray-900"
            }`}
          >
            <Icon className="h-5 w-5 mb-1" />
            <span className="text-xs">{text}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
