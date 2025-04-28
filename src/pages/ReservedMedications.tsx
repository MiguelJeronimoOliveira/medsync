
import { useState } from "react";
import { Pill, Bell, PackageOpen, PackageX, MapPin, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Alert,
  AlertTitle,
  AlertDescription,
} from "@/components/ui/alert";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/components/ui/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface ReservedProduct {
  id: number;
  name: string;
  pharmacy: string;
  pharmacyPhone: string;
  status: "available" | "out_of_stock" | "ordered";
  reservationDate: string;
  price: string;
}

interface DeliveryInfo {
  method: "pickup" | "delivery";
  address?: string;
  complement?: string;
  reference?: string;
}

const ReservedMedications = () => {
  const { toast } = useToast();
  const [deliveryInfo, setDeliveryInfo] = useState<DeliveryInfo>({ method: "pickup" });
  const [selectedProduct, setSelectedProduct] = useState<ReservedProduct | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [reservedProducts, setReservedProducts] = useState<ReservedProduct[]>([
    {
      id: 1,
      name: "Amoxicilina 500mg",
      pharmacy: "Farmácia São João",
      pharmacyPhone: "(11) 1234-5678",
      status: "available",
      reservationDate: "20/04/2024",
      price: "R$ 45,90",
    },
    {
      id: 2,
      name: "Dipirona 500mg",
      pharmacy: "Drogaria Vida",
      pharmacyPhone: "(11) 8765-4321",
      status: "out_of_stock",
      reservationDate: "19/04/2024",
      price: "R$ 15,90",
    },
    {
      id: 3,
      name: "Ibuprofeno 600mg",
      pharmacy: "Farmácia Popular",
      pharmacyPhone: "(11) 2468-1357",
      status: "ordered",
      reservationDate: "18/04/2024",
      price: "R$ 22,90",
    },
  ]);

  const handleConfirmPickup = (deliveryInfo: DeliveryInfo) => {
    if (!selectedProduct) return;

    const deliveryMethod = deliveryInfo.method === "pickup" ? "retirada no local" : "entrega";
    const deliveryDetails = deliveryInfo.method === "delivery" 
      ? `\nEndereço: ${deliveryInfo.address}`
      : "";

    setReservedProducts((prevProducts) =>
      prevProducts.filter((p) => p.id !== selectedProduct.id)
    );

    toast({
      title: "Pedido Confirmado",
      description: `${selectedProduct.name} - ${deliveryMethod}${deliveryDetails}`,
      variant: "default",
    });

    setIsDialogOpen(false);
    setSelectedProduct(null);
  };

  const handleViewDetails = (product: ReservedProduct) => {
    // Mostra toast com detalhes do produto
    toast({
      title: "Detalhes do Medicamento",
      description: `Status: ${getStatusInfo(product.status).text}
        \nFarmácia: ${product.pharmacy}
        \nTelefone: ${product.pharmacyPhone}
        \nReservado em: ${product.reservationDate}`,
      variant: "default",
      duration: 5000,
    });
  };

  const getStatusInfo = (status: ReservedProduct["status"]) => {
    switch (status) {
      case "available":
        return {
          icon: <PackageOpen className="h-4 w-4 text-green-500" />,
          text: "Disponível para Retirada",
          description: "O medicamento está disponível para retirada na farmácia.",
          color: "border-green-200 bg-green-50",
        };
      case "out_of_stock":
        return {
          icon: <PackageX className="h-4 w-4 text-red-500" />,
          text: "Fora de Estoque",
          description: "O medicamento está temporariamente indisponível.",
          color: "border-red-200 bg-red-50",
        };
      case "ordered":
        return {
          icon: <Bell className="h-4 w-4 text-yellow-500" />,
          text: "Encomendado",
          description: "O medicamento foi encomendado e chegará em breve.",
          color: "border-yellow-200 bg-yellow-50",
        };
      default:
        return {
          icon: null,
          text: "",
          description: "",
          color: "",
        };
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6 animate-fade-in">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-gray-900 flex items-center">
              <Pill className="w-6 h-6 mr-2 text-primary" />
              Medicamentos Reservados
            </h1>
          </div>

          <Alert className="mb-6 bg-blue-50 border-blue-200">
            <Bell className="h-4 w-4 text-blue-500" />
            <AlertTitle>Sistema de Notificações Ativo</AlertTitle>
            <AlertDescription>
              Você será notificado sobre atualizações no status dos seus medicamentos reservados.
            </AlertDescription>
          </Alert>

          <ScrollArea className="h-[600px]">
            <div className="space-y-4">
              {reservedProducts.map((product) => {
                const statusInfo = getStatusInfo(product.status);
                return (
                  <div
                    key={product.id}
                    className={`border rounded-lg p-4 ${statusInfo.color}`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center">
                          {statusInfo.icon}
                          <h3 className="font-medium text-gray-900 ml-2">
                            {product.name}
                          </h3>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          Farmácia: {product.pharmacy}
                        </p>
                        <p className="text-sm text-gray-600">
                          Telefone: {product.pharmacyPhone}
                        </p>
                        <p className="text-sm text-gray-600">
                          Reservado em: {product.reservationDate}
                        </p>
                        <p className="text-sm font-medium text-gray-900 mt-2">
                          {product.price}
                        </p>
                        <div className="mt-2">
                          <p className="text-sm font-medium">
                            Status: {statusInfo.text}
                          </p>
                          <p className="text-sm text-gray-600">
                            {statusInfo.description}
                          </p>
                        </div>
                      </div>
                      {product.status === "available" ? (
                        <Dialog open={isDialogOpen && selectedProduct?.id === product.id} onOpenChange={(open) => {
                          setIsDialogOpen(open);
                          if (!open) setSelectedProduct(null);
                        }}>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => {
                                setSelectedProduct(product);
                                setDeliveryInfo({ method: "pickup" });
                              }}
                            >
                              Confirmar Retirada
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                              <DialogTitle>Método de Retirada</DialogTitle>
                              <DialogDescription>
                                Escolha como deseja receber seu medicamento
                              </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                              <RadioGroup
                                value={deliveryInfo.method}
                                onValueChange={(value: "pickup" | "delivery") => 
                                  setDeliveryInfo({ ...deliveryInfo, method: value })}
                                className="grid gap-4"
                              >
                                <div className="flex items-center space-x-2">
                                  <RadioGroupItem value="pickup" id="pickup" />
                                  <Label htmlFor="pickup" className="flex items-center">
                                    <Store className="w-4 h-4 mr-2" />
                                    Retirar na Farmácia (Grátis)
                                  </Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <RadioGroupItem value="delivery" id="delivery" />
                                  <Label htmlFor="delivery" className="flex items-center">
                                    <MapPin className="w-4 h-4 mr-2" />
                                    Receber em Casa (Taxa: R$ 10,00)
                                  </Label>
                                </div>
                              </RadioGroup>

                              {deliveryInfo.method === "delivery" && (
                                <div className="grid gap-4">
                                  <div className="grid gap-2">
                                    <Label htmlFor="address">Endereço completo</Label>
                                    <Input
                                      id="address"
                                      value={deliveryInfo.address || ""}
                                      onChange={(e) =>
                                        setDeliveryInfo({
                                          ...deliveryInfo,
                                          address: e.target.value,
                                        })
                                      }
                                      placeholder="Rua, número, bairro, cidade"
                                    />
                                  </div>
                                  <div className="grid gap-2">
                                    <Label htmlFor="complement">Complemento</Label>
                                    <Input
                                      id="complement"
                                      value={deliveryInfo.complement || ""}
                                      onChange={(e) =>
                                        setDeliveryInfo({
                                          ...deliveryInfo,
                                          complement: e.target.value,
                                        })
                                      }
                                      placeholder="Apartamento, bloco, etc"
                                    />
                                  </div>
                                  <div className="grid gap-2">
                                    <Label htmlFor="reference">Ponto de referência</Label>
                                    <Input
                                      id="reference"
                                      value={deliveryInfo.reference || ""}
                                      onChange={(e) =>
                                        setDeliveryInfo({
                                          ...deliveryInfo,
                                          reference: e.target.value,
                                        })
                                      }
                                      placeholder="Próximo a..."
                                    />
                                  </div>
                                </div>
                              )}
                            </div>
                            <div className="flex justify-end gap-3">
                              <Button
                                variant="outline"
                                onClick={() => setIsDialogOpen(false)}
                              >
                                Cancelar
                              </Button>
                              <Button
                                onClick={() => handleConfirmPickup(deliveryInfo)}
                                disabled={
                                  deliveryInfo.method === "delivery" && !deliveryInfo.address
                                }
                              >
                                Confirmar
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      ) : (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewDetails(product)}
                        >
                          Ver Detalhes
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
};

export default ReservedMedications;
