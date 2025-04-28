
import { Link, useLocation } from "react-router-dom";
import {
  BarChart3,
  ShoppingBag,
  Package,
  Truck,
  DollarSign,
  Pill,
  Archive,
  ClipboardList,
} from "lucide-react";

const PharmacyNavigation = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const links = [
    { path: "/farmacia", text: "Dashboard", icon: BarChart3 },
    { path: "/farmacia/estoque", text: "Estoque", icon: Archive },
    { path: "/farmacia/produtos", text: "Produtos", icon: Pill },
    { path: "/farmacia/pedidos", text: "Pedidos", icon: Package },
    { path: "/farmacia/encomendas", text: "Encomendas", icon: ClipboardList },
    { path: "/farmacia/entregas", text: "Entregas", icon: Truck },
    { path: "/farmacia/vendas", text: "Vendas", icon: DollarSign },
    { path: "/farmacia/caixa", text: "Caixa", icon: ShoppingBag },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
      <div className="flex items-center h-16 px-4 md:px-6">
        <Link to="/farmacia" className="text-xl font-bold text-primary mr-6">
          Farmácia Central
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

export default PharmacyNavigation;
