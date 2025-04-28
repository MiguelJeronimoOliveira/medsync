
import { useState } from "react";
import DoctorNavigation from "@/components/DoctorNavigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DashboardStats from "@/components/doctor/DashboardStats";
import AppointmentsList from "@/components/doctor/AppointmentsList";
import PendingPrescriptions from "@/components/doctor/PendingPrescriptions";
import RecentMessages from "@/components/doctor/RecentMessages";
import CalendarView from "@/components/doctor/CalendarView";
import PatientsList from "@/components/doctor/PatientsList";
import PatientStats from "@/components/doctor/PatientStats";
import PrescriptionsManagement from "@/components/doctor/PrescriptionsManagement";

const DoctorDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  
  // Sample data
  const today = new Date();
  const formattedDate = today.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const upcomingAppointments = [
    {
      id: "1",
      patient: "Maria Silva",
      time: "09:30",
      type: "Consulta de rotina",
      status: "scheduled" // scheduled, in-progress, completed, canceled
    },
    {
      id: "2",
      patient: "João Santos",
      time: "10:45",
      type: "Retorno",
      status: "scheduled"
    },
    {
      id: "3",
      patient: "Ana Oliveira",
      time: "11:30",
      type: "Primeira consulta",
      status: "scheduled"
    },
    {
      id: "4",
      patient: "Carlos Ferreira",
      time: "14:15",
      type: "Consulta de emergência",
      status: "scheduled"
    },
    {
      id: "5",
      patient: "Fernanda Lima",
      time: "15:30",
      type: "Retorno",
      status: "scheduled"
    }
  ];

  const recentPatients = [
    {
      id: "1",
      name: "Pedro Alves",
      lastVisit: "18/04/2024",
      condition: "Hipertensão",
      status: "Estável"
    },
    {
      id: "2",
      name: "Carla Souza",
      lastVisit: "17/04/2024",
      condition: "Diabetes tipo 2",
      status: "Em tratamento"
    },
    {
      id: "3",
      name: "Roberto Martins",
      lastVisit: "15/04/2024",
      condition: "Artrite",
      status: "Em observação"
    }
  ];

  const pendingPrescriptions = [
    {
      id: "1",
      patient: "Ana Oliveira",
      medication: "Losartana 50mg",
      date: "22/04/2024",
      status: "pending"
    },
    {
      id: "2",
      patient: "Carlos Ferreira",
      medication: "Metformina 850mg",
      date: "22/04/2024",
      status: "pending"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <DoctorNavigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Dashboard do Médico</h1>
          <p className="text-gray-500">Dr. Ricardo Almeida | {formattedDate}</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="patients">Pacientes</TabsTrigger>
            <TabsTrigger value="prescriptions">Receitas</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <DashboardStats />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AppointmentsList appointments={upcomingAppointments} />

              <div className="space-y-6">
                <PendingPrescriptions prescriptions={pendingPrescriptions} />
                <RecentMessages />
              </div>
            </div>

            <CalendarView />
          </TabsContent>

          <TabsContent value="patients" className="space-y-6">
            <PatientsList patients={recentPatients} />
            <PatientStats />
          </TabsContent>

          <TabsContent value="prescriptions" className="space-y-6">
            <PrescriptionsManagement />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DoctorDashboard;
