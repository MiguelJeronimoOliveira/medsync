
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PartnerNavigation from "@/components/PartnerNavigation";
import DashboardStats from "@/components/partner/DashboardStats";
import RecentOrders from "@/components/partner/RecentOrders";
import CriticalStock from "@/components/partner/CriticalStock";
import SalesPerformance from "@/components/partner/SalesPerformance";
import SalesAnalysis from "@/components/partner/SalesAnalysis";
import InventoryOverview from "@/components/partner/InventoryOverview";

const PartnerDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-gray-50">
      <PartnerNavigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Dashboard do Parceiro</h1>
          <p className="text-gray-500">Bem-vindo de volta, Rede de Farmácias Central</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="sales">Vendas</TabsTrigger>
            <TabsTrigger value="inventory">Estoque</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <DashboardStats />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RecentOrders />
              <CriticalStock />
            </div>

            <SalesPerformance />
          </TabsContent>

          <TabsContent value="sales" className="space-y-6">
            <SalesAnalysis />
          </TabsContent>

          <TabsContent value="inventory" className="space-y-6">
            <InventoryOverview />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default PartnerDashboard;
