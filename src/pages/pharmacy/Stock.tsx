import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Package, Plus, RefreshCw, Search, Edit, Trash } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

type MedicationStock = {
  id: number;
  name: string;
  category: string;
  quantity: number;
  min: number;
  status: "ok" | "low" | "critical";
};

const PharmacyStock = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isRemoveDialogOpen, setIsRemoveDialogOpen] = useState(false);
  const [isReplenishDialogOpen, setIsReplenishDialogOpen] = useState(false);
  const [isAddItemDialogOpen, setIsAddItemDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MedicationStock | null>(null);
  const [replenishQuantity, setReplenishQuantity] = useState<string>("");
  const [newItemData, setNewItemData] = useState({
    name: "",
    category: "",
    quantity: 0,
    min: 0
  });

  // Dados de exemplo
  const [stockItems, setStockItems] = useState<MedicationStock[]>([
    { id: 1, name: "Dipirona 500mg", category: "Analgésico", quantity: 150, min: 30, status: "ok" },
    { id: 2, name: "Omeprazol 40mg", category: "Antiácido", quantity: 85, min: 20, status: "ok" },
    { id: 3, name: "Losartana 50mg", category: "Anti-hipertensivo", quantity: 25, min: 30, status: "low" },
    { id: 4, name: "Metformina 850mg", category: "Antidiabético", quantity: 10, min: 20, status: "critical" },
    { id: 5, name: "Amoxicilina 500mg", category: "Antibiótico", quantity: 32, min: 40, status: "low" },
  ]);

  const handleUpdateStock = () => {
    toast({
      title: "Atualização de Estoque",
      description: "O estoque foi atualizado com sucesso.",
    });
  };

  const handleEditItem = (item: MedicationStock) => {
    setSelectedItem(item);
    setIsEditDialogOpen(true);
  };

  const handleRemoveItem = (item: MedicationStock) => {
    setSelectedItem(item);
    setIsRemoveDialogOpen(true);
  };

  const handleReplenishItem = (item: MedicationStock) => {
    setSelectedItem(item);
    setReplenishQuantity("");
    setIsReplenishDialogOpen(true);
  };

  const handleAddItem = () => {
    setIsAddItemDialogOpen(true);
    setNewItemData({
      name: "",
      category: "",
      quantity: 0,
      min: 0
    });
  };

  const confirmEditItem = () => {
    if (!selectedItem) return;
    
    setStockItems(prev => 
      prev.map(item => 
        item.id === selectedItem.id ? selectedItem : item
      )
    );
    
    toast({
      title: "Item editado",
      description: `As informações de ${selectedItem.name} foram atualizadas com sucesso.`,
    });
    
    setIsEditDialogOpen(false);
    setSelectedItem(null);
  };

  const confirmRemoveItem = () => {
    if (!selectedItem) return;
    
    setStockItems(prev => 
      prev.filter(item => item.id !== selectedItem.id)
    );
    
    toast({
      title: "Item removido",
      description: `O medicamento ${selectedItem.name} foi removido com sucesso.`,
    });
    
    setIsRemoveDialogOpen(false);
    setSelectedItem(null);
  };

  const confirmReplenishItem = () => {
    if (!selectedItem) return;
    
    const quantity = parseInt(replenishQuantity);
    
    if (isNaN(quantity) || quantity <= 0) {
      toast({
        title: "Quantidade inválida",
        description: "A quantidade deve ser maior que zero.",
        variant: "destructive"
      });
      return;
    }
    
    const updatedStockItems = stockItems.map(item => {
      if (item.id === selectedItem.id) {
        const newQuantity = item.quantity + quantity;
        let newStatus: "ok" | "low" | "critical" = "ok";
        
        if (newQuantity <= item.min / 2) {
          newStatus = "critical";
        } else if (newQuantity <= item.min) {
          newStatus = "low";
        }
        
        return { ...item, quantity: newQuantity, status: newStatus };
      }
      return item;
    });
    
    setStockItems(updatedStockItems);
    
    toast({
      title: "Estoque atualizado",
      description: `Foram adicionadas ${quantity} unidades de ${selectedItem.name} ao estoque.`,
    });
    
    setIsReplenishDialogOpen(false);
    setSelectedItem(null);
  };

  const confirmAddItem = () => {
    if (!newItemData.name || !newItemData.category || newItemData.quantity < 0 || newItemData.min <= 0) {
      toast({
        title: "Dados inválidos",
        description: "Preencha todos os campos corretamente.",
        variant: "destructive"
      });
      return;
    }
    
    let status: "ok" | "low" | "critical" = "ok";
    
    if (newItemData.quantity <= newItemData.min / 2) {
      status = "critical";
    } else if (newItemData.quantity <= newItemData.min) {
      status = "low";
    }
    
    const newItem: MedicationStock = {
      id: stockItems.length > 0 ? Math.max(...stockItems.map(item => item.id)) + 1 : 1,
      name: newItemData.name,
      category: newItemData.category,
      quantity: newItemData.quantity,
      min: newItemData.min,
      status
    };
    
    setStockItems(prev => [...prev, newItem]);
    
    toast({
      title: "Item adicionado",
      description: `O medicamento ${newItemData.name} foi adicionado com sucesso.`,
    });
    
    setIsAddItemDialogOpen(false);
  };

  const filteredItems = stockItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Package className="h-6 w-6 mr-2 text-primary" />
            <h1 className="text-2xl font-bold">Gerenciamento de Estoque</h1>
          </div>
          <Button onClick={handleUpdateStock}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Atualizar Estoque
          </Button>
        </div>

        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center w-full max-w-md">
            <Input
              placeholder="Buscar medicamento..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="mr-2"
            />
            <Button variant="outline">
              <Search className="h-4 w-4" />
            </Button>
          </div>
          <Button onClick={handleAddItem}>
            <Plus className="h-4 w-4 mr-2" />
            Adicionar Item
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Estoque de Medicamentos</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Categoria</TableHead>
                  <TableHead>Quantidade</TableHead>
                  <TableHead>Mínimo</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.category}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>{item.min}</TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        item.status === "ok" 
                          ? "bg-green-100 text-green-800" 
                          : item.status === "low"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}>
                        {item.status === "ok" 
                          ? "Adequado" 
                          : item.status === "low" 
                          ? "Baixo" 
                          : "Crítico"}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleEditItem(item)}
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          Editar
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleReplenishItem(item)}
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          Repor
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleRemoveItem(item)}
                        >
                          <Trash className="h-4 w-4 mr-1" />
                          Remover
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Diálogo de Edição de Item */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Medicamento</DialogTitle>
            <DialogDescription>
              Editar informações do medicamento {selectedItem?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Nome</Label>
              <Input 
                id="edit-name" 
                value={selectedItem?.name || ""} 
                onChange={(e) => selectedItem && setSelectedItem({...selectedItem, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-category">Categoria</Label>
              <Input 
                id="edit-category" 
                value={selectedItem?.category || ""} 
                onChange={(e) => selectedItem && setSelectedItem({...selectedItem, category: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-quantity">Quantidade</Label>
              <Input 
                id="edit-quantity" 
                type="number" 
                value={selectedItem?.quantity || 0} 
                onChange={(e) => selectedItem && setSelectedItem({
                  ...selectedItem, 
                  quantity: parseInt(e.target.value) || 0,
                  status: calculateStatus(parseInt(e.target.value) || 0, selectedItem.min)
                })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-min">Quantidade Mínima</Label>
              <Input 
                id="edit-min" 
                type="number" 
                value={selectedItem?.min || 0} 
                onChange={(e) => selectedItem && setSelectedItem({
                  ...selectedItem, 
                  min: parseInt(e.target.value) || 0,
                  status: calculateStatus(selectedItem.quantity, parseInt(e.target.value) || 0)
                })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancelar</Button>
            <Button onClick={confirmEditItem}>Salvar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Diálogo de Remoção de Item */}
      <Dialog open={isRemoveDialogOpen} onOpenChange={setIsRemoveDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Remover Medicamento</DialogTitle>
            <DialogDescription>
              Você tem certeza que deseja remover o medicamento {selectedItem?.name}?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsRemoveDialogOpen(false)}>Cancelar</Button>
            <Button variant="destructive" onClick={confirmRemoveItem}>Remover</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Diálogo de Reposição de Item */}
      <Dialog open={isReplenishDialogOpen} onOpenChange={setIsReplenishDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Repor Estoque</DialogTitle>
            <DialogDescription>
              Adicionar unidades ao estoque de {selectedItem?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="current-quantity">Quantidade Atual</Label>
              <Input 
                id="current-quantity" 
                value={selectedItem?.quantity || 0} 
                readOnly 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="add-quantity">Quantidade a Adicionar</Label>
              <Input 
                id="add-quantity" 
                type="number"
                value={replenishQuantity}
                onChange={(e) => setReplenishQuantity(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsReplenishDialogOpen(false)}>Cancelar</Button>
            <Button onClick={confirmReplenishItem}>Confirmar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Diálogo de Adição de Item */}
      <Dialog open={isAddItemDialogOpen} onOpenChange={setIsAddItemDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Adicionar Medicamento</DialogTitle>
            <DialogDescription>
              Preencha os dados do novo medicamento
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="new-name">Nome</Label>
              <Input 
                id="new-name" 
                value={newItemData.name} 
                onChange={(e) => setNewItemData({...newItemData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-category">Categoria</Label>
              <Input 
                id="new-category" 
                value={newItemData.category} 
                onChange={(e) => setNewItemData({...newItemData, category: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-quantity">Quantidade Inicial</Label>
              <Input 
                id="new-quantity" 
                type="number" 
                value={newItemData.quantity || ""} 
                onChange={(e) => setNewItemData({...newItemData, quantity: parseInt(e.target.value) || 0})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-min">Quantidade Mínima</Label>
              <Input 
                id="new-min" 
                type="number" 
                value={newItemData.min || ""} 
                onChange={(e) => setNewItemData({...newItemData, min: parseInt(e.target.value) || 0})}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddItemDialogOpen(false)}>Cancelar</Button>
            <Button onClick={confirmAddItem}>Adicionar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Helper function to calculate status based on quantity and min values
const calculateStatus = (quantity: number, min: number): "ok" | "low" | "critical" => {
  if (quantity <= min / 2) {
    return "critical";
  } else if (quantity <= min) {
    return "low";
  } else {
    return "ok";
  }
};

export default PharmacyStock;
