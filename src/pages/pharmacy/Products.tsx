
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
import { Package, Plus, Search, Edit, Trash } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

// Product type definition
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  cost: number;
  margin: number;
  active: boolean;
}

const PharmacyProducts = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [addProductOpen, setAddProductOpen] = useState(false);
  const [editProductOpen, setEditProductOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    cost: "",
    active: true
  });

  // Products state
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "Dipirona 500mg", category: "Analgésico", price: 5.99, cost: 2.50, margin: 58.3, active: true },
    { id: 2, name: "Omeprazol 40mg", category: "Antiácido", price: 12.90, cost: 5.75, margin: 55.4, active: true },
    { id: 3, name: "Losartana 50mg", category: "Anti-hipertensivo", price: 8.50, cost: 3.20, margin: 62.4, active: true },
    { id: 4, name: "Metformina 850mg", category: "Antidiabético", price: 9.90, cost: 4.30, margin: 56.6, active: false },
  ]);

  // Calculate filtered products
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handler for search
  const handleSearch = () => {
    // Already filtering in computed value, just show a toast for feedback
    toast({
      title: "Busca realizada",
      description: `Resultados para "${searchTerm}": ${filteredProducts.length} produtos encontrados.`,
    });
  };

  // Handler for adding a product
  const handleAddProduct = () => {
    setFormData({
      name: "",
      category: "",
      price: "",
      cost: "",
      active: true
    });
    setAddProductOpen(true);
  };

  // Handler for saving a new product
  const handleSaveNewProduct = () => {
    const price = parseFloat(formData.price);
    const cost = parseFloat(formData.cost);
    
    if (!formData.name || !formData.category || isNaN(price) || isNaN(cost)) {
      toast({
        title: "Erro",
        description: "Preencha todos os campos corretamente.",
        variant: "destructive"
      });
      return;
    }

    // Calculate margin
    const margin = ((price - cost) / price) * 100;

    // Create new product
    const newProduct = {
      id: Math.max(0, ...products.map(p => p.id)) + 1,
      name: formData.name,
      category: formData.category,
      price: price,
      cost: cost,
      margin: margin,
      active: formData.active
    };

    // Add to products list
    setProducts([...products, newProduct]);
    
    // Close dialog and show success toast
    setAddProductOpen(false);
    toast({
      title: "Produto adicionado",
      description: `${newProduct.name} foi adicionado ao catálogo.`,
    });
  };

  // Handler for editing a product
  const handleEditProduct = (product: Product) => {
    setCurrentProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price.toString(),
      cost: product.cost.toString(),
      active: product.active
    });
    setEditProductOpen(true);
  };

  // Handler for saving edited product
  const handleSaveEditedProduct = () => {
    if (!currentProduct) return;
    
    const price = parseFloat(formData.price);
    const cost = parseFloat(formData.cost);
    
    if (!formData.name || !formData.category || isNaN(price) || isNaN(cost)) {
      toast({
        title: "Erro",
        description: "Preencha todos os campos corretamente.",
        variant: "destructive"
      });
      return;
    }

    // Calculate margin
    const margin = ((price - cost) / price) * 100;

    // Update product
    const updatedProducts = products.map(p => {
      if (p.id === currentProduct.id) {
        return {
          ...p,
          name: formData.name,
          category: formData.category,
          price: price,
          cost: cost,
          margin: margin,
          active: formData.active
        };
      }
      return p;
    });

    // Update state
    setProducts(updatedProducts);
    
    // Close dialog and show success toast
    setEditProductOpen(false);
    toast({
      title: "Produto atualizado",
      description: `${formData.name} foi atualizado com sucesso.`,
    });
  };

  // Handler for deleting a product
  const handleDeleteProduct = (product: Product) => {
    setCurrentProduct(product);
    setDeleteConfirmOpen(true);
  };

  // Handler for confirming deletion
  const handleConfirmDelete = () => {
    if (!currentProduct) return;
    
    // Filter out the product
    const updatedProducts = products.filter(p => p.id !== currentProduct.id);
    
    // Update state
    setProducts(updatedProducts);
    
    // Close dialog and show success toast
    setDeleteConfirmOpen(false);
    toast({
      title: "Produto removido",
      description: `${currentProduct.name} foi removido do catálogo.`,
    });
  };

  // Handler for form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  // Handler for select changes
  const handleSelectChange = (value: string, field: string) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Package className="h-6 w-6 mr-2 text-primary" />
            <h1 className="text-2xl font-bold">Gerenciamento de Produtos</h1>
          </div>
          <Button onClick={handleAddProduct}>
            <Plus className="h-4 w-4 mr-2" />
            Adicionar Produto
          </Button>
        </div>

        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center w-full max-w-md">
            <Input
              placeholder="Buscar produto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="mr-2"
            />
            <Button variant="outline" onClick={handleSearch}>
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Catálogo de Produtos</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Categoria</TableHead>
                  <TableHead>Preço (R$)</TableHead>
                  <TableHead>Custo (R$)</TableHead>
                  <TableHead>Margem (%)</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-4 text-muted-foreground">
                      Nenhum produto encontrado
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>{product.name}</TableCell>
                      <TableCell>{product.category}</TableCell>
                      <TableCell>{product.price.toFixed(2)}</TableCell>
                      <TableCell>{product.cost.toFixed(2)}</TableCell>
                      <TableCell>{product.margin.toFixed(1)}%</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          product.active 
                            ? "bg-green-100 text-green-800" 
                            : "bg-gray-100 text-gray-800"
                        }`}>
                          {product.active ? "Ativo" : "Inativo"}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" onClick={() => handleEditProduct(product)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDeleteProduct(product)}>
                            <Trash className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Add Product Dialog */}
      <Dialog open={addProductOpen} onOpenChange={setAddProductOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Adicionar Novo Produto</DialogTitle>
            <DialogDescription>
              Preencha os detalhes do produto para adicioná-lo ao catálogo.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Nome do Produto</Label>
              <Input 
                id="name" 
                name="name" 
                value={formData.name} 
                onChange={handleInputChange} 
                placeholder="Ex: Dipirona 500mg" 
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="category">Categoria</Label>
              <Select 
                value={formData.category} 
                onValueChange={(value) => handleSelectChange(value, "category")}
              >
                <SelectTrigger id="category">
                  <SelectValue placeholder="Selecione uma categoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Analgésico">Analgésico</SelectItem>
                  <SelectItem value="Antiácido">Antiácido</SelectItem>
                  <SelectItem value="Anti-hipertensivo">Anti-hipertensivo</SelectItem>
                  <SelectItem value="Antidiabético">Antidiabético</SelectItem>
                  <SelectItem value="Antibiótico">Antibiótico</SelectItem>
                  <SelectItem value="Vitamina">Vitamina</SelectItem>
                  <SelectItem value="Cosmético">Cosmético</SelectItem>
                  <SelectItem value="Higiene">Higiene</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="price">Preço de Venda (R$)</Label>
                <Input 
                  id="price" 
                  name="price" 
                  type="number" 
                  step="0.01" 
                  min="0" 
                  value={formData.price} 
                  onChange={handleInputChange} 
                  placeholder="0.00" 
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="cost">Custo (R$)</Label>
                <Input 
                  id="cost" 
                  name="cost" 
                  type="number" 
                  step="0.01" 
                  min="0" 
                  value={formData.cost} 
                  onChange={handleInputChange} 
                  placeholder="0.00" 
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="active"
                name="active"
                checked={formData.active}
                onChange={handleInputChange}
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <Label htmlFor="active">Produto Ativo</Label>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>
            <Button onClick={handleSaveNewProduct}>Adicionar Produto</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Product Dialog */}
      <Dialog open={editProductOpen} onOpenChange={setEditProductOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Editar Produto</DialogTitle>
            <DialogDescription>
              Atualize as informações do produto.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-name">Nome do Produto</Label>
              <Input 
                id="edit-name" 
                name="name" 
                value={formData.name} 
                onChange={handleInputChange}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-category">Categoria</Label>
              <Select 
                value={formData.category} 
                onValueChange={(value) => handleSelectChange(value, "category")}
              >
                <SelectTrigger id="edit-category">
                  <SelectValue placeholder="Selecione uma categoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Analgésico">Analgésico</SelectItem>
                  <SelectItem value="Antiácido">Antiácido</SelectItem>
                  <SelectItem value="Anti-hipertensivo">Anti-hipertensivo</SelectItem>
                  <SelectItem value="Antidiabético">Antidiabético</SelectItem>
                  <SelectItem value="Antibiótico">Antibiótico</SelectItem>
                  <SelectItem value="Vitamina">Vitamina</SelectItem>
                  <SelectItem value="Cosmético">Cosmético</SelectItem>
                  <SelectItem value="Higiene">Higiene</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-price">Preço de Venda (R$)</Label>
                <Input 
                  id="edit-price" 
                  name="price" 
                  type="number" 
                  step="0.01" 
                  min="0" 
                  value={formData.price} 
                  onChange={handleInputChange}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-cost">Custo (R$)</Label>
                <Input 
                  id="edit-cost" 
                  name="cost" 
                  type="number" 
                  step="0.01" 
                  min="0" 
                  value={formData.cost} 
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="edit-active"
                name="active"
                checked={formData.active}
                onChange={handleInputChange}
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <Label htmlFor="edit-active">Produto Ativo</Label>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>
            <Button onClick={handleSaveEditedProduct}>Salvar Alterações</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Confirmar Exclusão</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja excluir o produto "{currentProduct?.name}"?
              Esta ação não pode ser desfeita.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>
            <Button variant="destructive" onClick={handleConfirmDelete}>
              Excluir Produto
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PharmacyProducts;
