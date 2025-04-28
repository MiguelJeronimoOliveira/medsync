
import { Link, useLocation } from "react-router-dom";
import {
  BarChart3,
  Calendar,
  FileText,
  User,
  MessageCircle,
  Pill,
  BookOpen,
  Utensils,
} from "lucide-react";

const DoctorNavigation = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const links = [
    { path: "/medico", text: "Dashboard", icon: BarChart3 },
    { path: "/medico/agendamento", text: "Agenda", icon: Calendar },
    { path: "/medico/consulta", text: "Consulta", icon: User },
    { path: "/medico/prescricoes", text: "Prescrições", icon: Pill },
    { path: "/medico/receitas", text: "Receitas", icon: FileText },
    { path: "/medico/dieta", text: "Dietas", icon: Utensils },
    { path: "/medico/chat", text: "Chat", icon: MessageCircle },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
      <div className="flex items-center h-16 px-4 md:px-6">
        <Link to="/medico" className="text-xl font-bold text-primary mr-6">
          Portal do Médico
        </Link>
        <div className="hidden md:flex space-x-1 overflow-x-auto">
          {links.map(({ path, text, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center px-3 py-2 rounded-md text-sm ${
                isActive(path)
                  ? "bg-primary/10 text-primary"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Icon className="h-4 w-4 mr-2" />
              <span>{text}</span>
            </Link>
          ))}
        </div>
      </div>
      
      {/* Mobile navigation */}
      <div className="md:hidden flex overflow-x-auto border-t">
        {links.map(({ path, text, icon: Icon }) => (
          <Link
            key={path}
            to={path}
            className={`flex flex-col items-center justify-center flex-1 py-2 ${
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

export default DoctorNavigation;
