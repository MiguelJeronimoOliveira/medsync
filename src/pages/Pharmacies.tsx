
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Clock,
  Phone,
  Search,
  ChevronRight,
  Star,
  Filter,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Pharmacy = {
  id: string;
  name: string;
  address: string;
  distance: string;
  phone: string;
  hours: string;
  rating: number;
  status: "open" | "closed";
  image: string;
};

const PharmaciesDashboard = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterDistance, setFilterDistance] = useState("");
  const [selectedTab, setSelectedTab] = useState("map");
  const [selectedPharmacy, setSelectedPharmacy] = useState<Pharmacy | null>(
    null
  );

  // Sample data
  const pharmacies: Pharmacy[] = [
    {
      id: "1",
      name: "Farmácia Central",
      address: "Rua das Flores, 123",
      distance: "0.8 km",
      phone: "(11) 3456-7890",
      hours: "08:00 - 22:00",
      rating: 4.8,
      status: "open",
      image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    },
    {
      id: "2",
      name: "Drogaria São Paulo",
      address: "Av. Paulista, 1000",
      distance: "1.2 km",
      phone: "(11) 3333-4444",
      hours: "24 horas",
      rating: 4.6,
      status: "open",
      image: "https://images.unsplash.com/photo-1576602976047-174e57a47881?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    },
    {
      id: "3",
      name: "Farmácia Popular",
      address: "Rua Augusta, 789",
      distance: "2.5 km",
      phone: "(11) 2222-3333",
      hours: "07:00 - 19:00",
      rating: 4.3,
      status: "closed",
      image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    },
    {
      id: "4",
      name: "Drogasil",
      address: "Av. Brasil, 500",
      distance: "3.1 km",
      phone: "(11) 5555-6666",
      hours: "08:00 - 21:00",
      rating: 4.5,
      status: "open",
      image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    },
    {
      id: "5",
      name: "Farma Mais",
      address: "Rua Consolação, 456",
      distance: "4.2 km",
      phone: "(11) 7777-8888",
      hours: "09:00 - 20:00",
      rating: 4.1,
      status: "open",
      image: "https://images.unsplash.com/photo-1576074356626-80808bbd0af2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    },
  ];

  const filteredPharmacies = pharmacies
    .filter(
      (pharmacy) =>
        pharmacy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        pharmacy.address.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((pharmacy) => {
      if (!filterOpen) return true;
      return pharmacy.status === "open";
    })
    .filter((pharmacy) => {
      if (!filterDistance) return true;
      const distanceNum = parseFloat(pharmacy.distance);
      if (filterDistance === "1km") return distanceNum <= 1;
      if (filterDistance === "3km") return distanceNum <= 3;
      if (filterDistance === "5km") return distanceNum <= 5;
      if (filterDistance === "10km") return distanceNum <= 10;
      return true;
    });

  const handleCardClick = (pharmacy: Pharmacy) => {
    setSelectedPharmacy(pharmacy);
  };

  const reserveMedication = () => {
    if (selectedPharmacy) {
      toast({
        title: "Solicitação enviada",
        description: `Sua reserva na ${selectedPharmacy.name} foi enviada com sucesso!`,
      });
      setSelectedPharmacy(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 pt-16 pb-20">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold mt-6 mb-4">Farmácias Próximas</h1>

        <div className="mb-6">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  className="pl-10"
                  placeholder="Buscar farmácia por nome ou endereço..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant={filterOpen ? "default" : "outline"}
                onClick={() => setFilterOpen(!filterOpen)}
                className="whitespace-nowrap"
              >
                {filterOpen ? "Aberto Agora" : "Todos"}
              </Button>
              <Select value={filterDistance} onValueChange={setFilterDistance}>
                <SelectTrigger className="w-[140px]">
                  <div className="flex items-center">
                    <Filter className="w-4 h-4 mr-2" />
                    <span>
                      {filterDistance ? filterDistance : "Distância"}
                    </span>
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Qualquer</SelectItem>
                  <SelectItem value="1km">Até 1km</SelectItem>
                  <SelectItem value="3km">Até 3km</SelectItem>
                  <SelectItem value="5km">Até 5km</SelectItem>
                  <SelectItem value="10km">Até 10km</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="mb-4">
            <TabsTrigger value="map">Mapa</TabsTrigger>
            <TabsTrigger value="list">Lista</TabsTrigger>
            <TabsTrigger value="favorites">Favoritas</TabsTrigger>
          </TabsList>
          
          <TabsContent value="map" className="space-y-4">
            <div className="rounded-lg overflow-hidden h-[200px] bg-gray-200">
              <div className="h-full w-full flex items-center justify-center text-gray-500">
                Mapa da região com farmácias próximas
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {filteredPharmacies.map((pharmacy) => (
                <Card 
                  key={pharmacy.id} 
                  className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleCardClick(pharmacy)}
                >
                  <div className="h-32 w-full overflow-hidden">
                    <img 
                      src={pharmacy.image} 
                      alt={pharmacy.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg">{pharmacy.name}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        pharmacy.status === "open" 
                          ? "bg-green-100 text-green-800" 
                          : "bg-red-100 text-red-800"
                      }`}>
                        {pharmacy.status === "open" ? "Aberto" : "Fechado"}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500 mb-1">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{pharmacy.address}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500 mb-1">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>{pharmacy.hours}</span>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-500 mr-1" />
                        <span className="text-sm font-medium">{pharmacy.rating}</span>
                      </div>
                      <span className="text-sm text-primary">{pharmacy.distance}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {filteredPharmacies.length === 0 && (
              <Alert>
                <AlertTitle>Nenhuma farmácia encontrada</AlertTitle>
                <AlertDescription>
                  Tente ajustar seus filtros de busca para encontrar farmácias disponíveis.
                </AlertDescription>
              </Alert>
            )}
          </TabsContent>
          
          <TabsContent value="list" className="space-y-4">
            {filteredPharmacies.map((pharmacy) => (
              <Card 
                key={pharmacy.id} 
                className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleCardClick(pharmacy)}
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg">{pharmacy.name}</h3>
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{pharmacy.address}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{pharmacy.hours}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500 mt-1">
                        <Phone className="h-4 w-4 mr-1" />
                        <span>{pharmacy.phone}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className={`text-xs px-2 py-1 rounded-full mb-2 ${
                        pharmacy.status === "open" 
                          ? "bg-green-100 text-green-800" 
                          : "bg-red-100 text-red-800"
                      }`}>
                        {pharmacy.status === "open" ? "Aberto" : "Fechado"}
                      </span>
                      <div className="flex items-center mt-1">
                        <Star className="h-4 w-4 text-yellow-500 mr-1" />
                        <span className="text-sm font-medium">{pharmacy.rating}</span>
                      </div>
                      <span className="text-sm text-primary mt-1">{pharmacy.distance}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {filteredPharmacies.length === 0 && (
              <Alert>
                <AlertTitle>Nenhuma farmácia encontrada</AlertTitle>
                <AlertDescription>
                  Tente ajustar seus filtros de busca para encontrar farmácias disponíveis.
                </AlertDescription>
              </Alert>
            )}
          </TabsContent>
          
          <TabsContent value="favorites" className="space-y-4">
            <Alert>
              <AlertTitle>Sem farmácias favoritas</AlertTitle>
              <AlertDescription>
                Você ainda não adicionou nenhuma farmácia aos favoritos.
              </AlertDescription>
            </Alert>
          </TabsContent>
        </Tabs>
      </div>

      {selectedPharmacy && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>{selectedPharmacy.name}</CardTitle>
              <CardDescription>{selectedPharmacy.address}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="h-48 w-full overflow-hidden rounded-md">
                <img 
                  src={selectedPharmacy.image} 
                  alt={selectedPharmacy.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Horário</p>
                  <p>{selectedPharmacy.hours}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Telefone</p>
                  <p>{selectedPharmacy.phone}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Distância</p>
                  <p>{selectedPharmacy.distance}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Avaliação</p>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 mr-1" />
                    <span>{selectedPharmacy.rating}</span>
                  </div>
                </div>
              </div>
            </CardContent>
            <div className="p-6 pt-0 flex flex-col sm:flex-row gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setSelectedPharmacy(null)}
              >
                Fechar
              </Button>
              <Button 
                className="flex-1"
                onClick={reserveMedication}
              >
                Reservar Medicamentos
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default PharmaciesDashboard;
