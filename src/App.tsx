
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Index from "./pages/Index";
import Home from "./pages/Home"; // Recriando a página Home original
import Profile from "./pages/Profile";
import Prescriptions from "./pages/Prescriptions";
import ReservedMedications from "./pages/ReservedMedications";
import Chat from "./pages/Chat";
import PharmaciesDashboard from "./pages/farmacias/Dashboard";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Admin from "./pages/Admin";
import PartnerMedications from "./pages/partner/Medications";
import PartnerClients from "./pages/partner/Clients";
import PartnerSettings from "./pages/partner/Settings";
import DoctorPrescriptions from "./pages/doctor/Prescriptions";

// Dashboards
import PartnerDashboard from "./pages/PartnerDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import PharmacyDashboard from "./pages/PharmacyDashboard";

// Novas páginas da farmácia (parceiro)
import PharmacyStock from "./pages/pharmacy/Stock";
import PharmacyCashier from "./pages/pharmacy/Cashier";
import PharmacyProducts from "./pages/pharmacy/Products";
import PharmacySales from "./pages/pharmacy/Sales";
import PharmacyOrders from "./pages/pharmacy/Orders";
import PharmacyRequests from "./pages/pharmacy/Requests";
import PharmacyDeliveries from "./pages/pharmacy/Deliveries";

// Novas páginas do médico
import DoctorSchedule from "./pages/doctor/Schedule";
import DoctorConsultation from "./pages/doctor/Consultation";
import DoctorRecipes from "./pages/doctor/Recipes";
import DoctorChat from "./pages/doctor/Chat";
import DoctorDiet from "./pages/doctor/Diet";

import { Toaster } from "@/components/ui/toaster";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<Index />} />
        
        <Route path="/home" element={<Home />} /> {/* Nova rota para a página Home */}
        
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Admin />} />
        
        {/* Rotas do parceiro/farmácia */}
        <Route path="/parceiro" element={<PartnerDashboard />} />
        <Route path="/parceiro/medicamentos" element={<PartnerMedications />} />
        <Route path="/parceiro/farmacias" element={<PartnerDashboard />} />
        <Route path="/parceiro/clientes" element={<PartnerClients />} />
        <Route path="/parceiro/configuracoes" element={<PartnerSettings />} />
        
        {/* Rotas da farmácia específica */}
        <Route path="/farmacia" element={<PharmacyDashboard />} />
        <Route path="/farmacia/estoque" element={<PharmacyStock />} />
        <Route path="/farmacia/caixa" element={<PharmacyCashier />} />
        <Route path="/farmacia/produtos" element={<PharmacyProducts />} />
        <Route path="/farmacia/vendas" element={<PharmacySales />} />
        <Route path="/farmacia/pedidos" element={<PharmacyOrders />} />
        <Route path="/farmacia/encomendas" element={<PharmacyRequests />} />
        <Route path="/farmacia/entregas" element={<PharmacyDeliveries />} />
        
        {/* Rotas do médico */}
        <Route path="/medico" element={<DoctorDashboard />} />
        <Route path="/medico/prescricoes" element={<DoctorPrescriptions />} />
        <Route path="/medico/agendamento" element={<DoctorSchedule />} />
        <Route path="/medico/consulta" element={<DoctorConsultation />} />
        <Route path="/medico/receitas" element={<DoctorRecipes />} />
        <Route path="/medico/chat" element={<DoctorChat />} />
        <Route path="/medico/dieta" element={<DoctorDiet />} />
        
        {/* User routes with Navigation */}
        <Route
          path="*"
          element={
            <>
              <Navigation />
              <Routes>
                <Route path="/app" element={<Profile />} />
                <Route path="/perfil" element={<Profile />} />
                <Route path="/receitas" element={<Prescriptions />} />
                <Route path="/farmacias" element={<PharmaciesDashboard />} />
                <Route path="/medicamentos-reservados" element={<ReservedMedications />} />
                <Route path="/chat" element={<Chat />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </>
          }
        />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;
