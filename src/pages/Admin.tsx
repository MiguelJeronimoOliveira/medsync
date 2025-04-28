
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  Bell, 
  ShieldAlert, 
  Settings, 
  Database,
  Edit,
  AlertTriangle,
  UserPlus,
  Trash
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type User = {
  id: string;
  name: string;
  email: string;
  type: string;
  status: "active" | "pending";
};

const Admin = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isEditUserDialogOpen, setIsEditUserDialogOpen] = useState(false);
  const [isBlockUserDialogOpen, setIsBlockUserDialogOpen] = useState(false);
  const [isAddUserDialogOpen, setIsAddUserDialogOpen] = useState(false);
  const [isDeleteUserDialogOpen, setIsDeleteUserDialogOpen] = useState(false);
  const [newUserData, setNewUserData] = useState({
    name: "",
    email: "",
    type: "paciente",
    password: ""
  });

  // Dados de exemplo
  const [users, setUsers] = useState<User[]>([
    {
      id: "1",
      name: "Maria Silva",
      email: "maria@example.com",
      type: "Paciente",
      status: "active"
    },
    {
      id: "2",
      name: "João Santos",
      email: "joao@example.com",
      type: "Médico",
      status: "active"
    },
    {
      id: "3",
      name: "Ana Oliveira",
      email: "ana@example.com",
      type: "Farmácia",
      status: "pending"
    }
  ]);

  // Funções para lidar com ações de usuários
  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setIsEditUserDialogOpen(true);
  };

  const saveUserChanges = () => {
    toast({
      title: "Usuário atualizado",
      description: `As informações de ${selectedUser?.name} foram atualizadas com sucesso.`,
    });
    setIsEditUserDialogOpen(false);
    setSelectedUser(null);
  };

  const handleBlockUser = (user: User) => {
    setSelectedUser(user);
    setIsBlockUserDialogOpen(true);
  };

  const confirmBlockUser = () => {
    toast({
      title: "Usuário bloqueado",
      description: `O usuário ${selectedUser?.name} foi bloqueado com sucesso.`,
    });
    setIsBlockUserDialogOpen(false);
    setSelectedUser(null);
  };

  const handleApproveUser = (user: User) => {
    toast({
      title: "Usuário aprovado",
      description: `O usuário ${user.name} foi aprovado com sucesso.`,
    });
  };

  const handleAddUser = () => {
    setIsAddUserDialogOpen(true);
    setNewUserData({
      name: "",
      email: "",
      type: "paciente",
      password: ""
    });
  };

  const confirmAddUser = () => {
    if (!newUserData.name || !newUserData.email || !newUserData.password) {
      toast({
        title: "Dados inválidos",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive"
      });
      return;
    }

    const newUser: User = {
      id: (users.length + 1).toString(),
      name: newUserData.name,
      email: newUserData.email,
      type: newUserData.type === "paciente" ? "Paciente" : 
            newUserData.type === "medico" ? "Médico" : "Farmácia",
      status: "active"
    };

    setUsers([...users, newUser]);

    toast({
      title: "Usuário adicionado",
      description: `O usuário ${newUserData.name} foi adicionado com sucesso.`,
    });
    setIsAddUserDialogOpen(false);
  };

  const handleDeleteUser = (user: User) => {
    setSelectedUser(user);
    setIsDeleteUserDialogOpen(true);
  };

  const confirmDeleteUser = () => {
    const updatedUsers = users.filter(user => user.id !== selectedUser?.id);
    setUsers(updatedUsers);

    toast({
      title: "Usuário excluído",
      description: `O usuário ${selectedUser?.name} foi excluído com sucesso.`,
    });
    setIsDeleteUserDialogOpen(false);
    setSelectedUser(null);
  };

  const handleUpdateDashboard = () => {
    toast({
      title: "Dashboard atualizado",
      description: "Dados do dashboard atualizados com sucesso.",
    });
  };

  const handleSaveSettings = () => {
    toast({
      title: "Configurações salvas",
      description: "As configurações do sistema foram atualizadas com sucesso.",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <div className="bg-white w-full md:w-64 md:min-h-screen shadow-sm border-r">
          <div className="p-4 border-b">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold">Admin Panel</h1>
            </div>
          </div>
          <ScrollArea className="h-[calc(100vh-64px)]">
            <div className="p-2">
              <Button
                variant={activeTab === "dashboard" ? "secondary" : "ghost"}
                className="w-full justify-start mb-1"
                onClick={() => setActiveTab("dashboard")}
              >
                <Database className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
              <Button
                variant={activeTab === "users" ? "secondary" : "ghost"}
                className="w-full justify-start mb-1"
                onClick={() => setActiveTab("users")}
              >
                <Users className="mr-2 h-4 w-4" />
                Usuários
              </Button>
              <Button
                variant={activeTab === "settings" ? "secondary" : "ghost"}
                className="w-full justify-start mb-1"
                onClick={() => setActiveTab("settings")}
              >
                <Settings className="mr-2 h-4 w-4" />
                Configurações
              </Button>
            </div>
          </ScrollArea>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 md:p-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsContent value="dashboard" className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Dashboard</h2>
                <Button onClick={handleUpdateDashboard}>
                  Atualizar dados
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Usuários Ativos
                    </CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">245</div>
                    <p className="text-xs text-muted-foreground">
                      +4% em relação ao mês anterior
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Acessos ao Sistema
                    </CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">1,234</div>
                    <p className="text-xs text-muted-foreground">
                      +12% em relação ao mês anterior
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      Notificações
                    </CardTitle>
                    <Bell className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">18</div>
                    <p className="text-xs text-muted-foreground">
                      5 requerem ação imediata
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Últimas Atividades</CardTitle>
                  <CardDescription>
                    Atividades mais recentes no sistema
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Usuário</TableHead>
                        <TableHead>Ação</TableHead>
                        <TableHead>Data</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>Maria Silva</TableCell>
                        <TableCell>Login no Sistema</TableCell>
                        <TableCell>23/04/2024</TableCell>
                        <TableCell>
                          <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-green-100 text-green-800">
                            Sucesso
                          </span>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>João Santos</TableCell>
                        <TableCell>Atualização de Perfil</TableCell>
                        <TableCell>23/04/2024</TableCell>
                        <TableCell>
                          <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-yellow-100 text-yellow-800">
                            Pendente
                          </span>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Ana Oliveira</TableCell>
                        <TableCell>Solicitação de Cadastro</TableCell>
                        <TableCell>22/04/2024</TableCell>
                        <TableCell>
                          <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-blue-100 text-blue-800">
                            Em Análise
                          </span>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="users" className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Gerenciar Usuários</h2>
                <Button onClick={handleAddUser}>
                  <UserPlus className="mr-2 h-4 w-4" />
                  Adicionar Usuário
                </Button>
              </div>

              <Card>
                <CardContent className="p-6">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nome</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Tipo</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell>{user.name}</TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>{user.type}</TableCell>
                          <TableCell>
                            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              user.status === "active" 
                                ? "bg-green-100 text-green-800" 
                                : "bg-yellow-100 text-yellow-800"
                            }`}>
                              {user.status === "active" ? "Ativo" : "Pendente"}
                            </span>
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditUser(user)}
                              >
                                <Edit className="h-4 w-4 mr-1" />
                                Editar
                              </Button>
                              {user.status === "active" ? (
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handleBlockUser(user)}
                                >
                                  <AlertTriangle className="h-4 w-4 mr-1" />
                                  Bloquear
                                </Button>
                              ) : (
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handleApproveUser(user)}
                                >
                                  Aprovar
                                </Button>
                              )}
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteUser(user)}
                              >
                                <Trash className="h-4 w-4 mr-1" />
                                Excluir
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Configurações do Sistema</h2>
                <Button onClick={handleSaveSettings}>
                  Salvar Alterações
                </Button>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle>Configurações Gerais</CardTitle>
                  <CardDescription>
                    Ajuste as configurações básicas do sistema
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="system-name">Nome do Sistema</Label>
                      <Input
                        id="system-name"
                        type="text"
                        defaultValue="Sistema de Gerenciamento de Medicamentos"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-email">Email de Contato</Label>
                      <Input
                        id="contact-email"
                        type="email"
                        defaultValue="contato@sistema.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="session-timeout">Tempo de Sessão (minutos)</Label>
                      <Input
                        id="session-timeout"
                        type="number"
                        defaultValue="30"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="max-login-attempts">Tentativas Máximas de Login</Label>
                      <Input
                        id="max-login-attempts"
                        type="number"
                        defaultValue="5"
                      />
                    </div>
                  </div>
                  <div className="pt-4">
                    <h3 className="text-sm font-medium mb-2">Notificações do Sistema</h3>
                    <div className="flex items-center space-x-2 mb-2">
                      <input type="checkbox" id="notify-new-users" defaultChecked />
                      <label htmlFor="notify-new-users">Notificar novos cadastros de usuários</label>
                    </div>
                    <div className="flex items-center space-x-2 mb-2">
                      <input type="checkbox" id="notify-failed-logins" defaultChecked />
                      <label htmlFor="notify-failed-logins">Alertar sobre tentativas de login falhas</label>
                    </div>
                    <div className="flex items-center space-x-2 mb-2">
                      <input type="checkbox" id="notify-system-updates" defaultChecked />
                      <label htmlFor="notify-system-updates">Notificar sobre atualizações do sistema</label>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Dialogs para as operações */}
      {/* Dialog de Edição de Usuário */}
      <Dialog open={isEditUserDialogOpen} onOpenChange={setIsEditUserDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Usuário</DialogTitle>
            <DialogDescription>
              Editar informações do usuário {selectedUser?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Nome</Label>
              <Input id="edit-name" type="text" defaultValue={selectedUser?.name} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-email">Email</Label>
              <Input id="edit-email" type="email" defaultValue={selectedUser?.email} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-type">Tipo</Label>
              <Input id="edit-type" type="text" defaultValue={selectedUser?.type} readOnly />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditUserDialogOpen(false)}>Cancelar</Button>
            <Button onClick={saveUserChanges}>Salvar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog de Bloqueio de Usuário */}
      <Dialog open={isBlockUserDialogOpen} onOpenChange={setIsBlockUserDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Bloquear Usuário</DialogTitle>
            <DialogDescription>
              Você tem certeza que deseja bloquear o usuário {selectedUser?.name}?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsBlockUserDialogOpen(false)}>Cancelar</Button>
            <Button variant="destructive" onClick={confirmBlockUser}>Bloquear</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog de Adicionar Usuário */}
      <Dialog open={isAddUserDialogOpen} onOpenChange={setIsAddUserDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Adicionar Usuário</DialogTitle>
            <DialogDescription>
              Preencha os dados para adicionar um novo usuário
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="new-name">Nome</Label>
              <Input 
                id="new-name" 
                type="text" 
                value={newUserData.name}
                onChange={(e) => setNewUserData({...newUserData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-email">Email</Label>
              <Input 
                id="new-email" 
                type="email" 
                value={newUserData.email}
                onChange={(e) => setNewUserData({...newUserData, email: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-password">Senha</Label>
              <Input 
                id="new-password" 
                type="password" 
                value={newUserData.password}
                onChange={(e) => setNewUserData({...newUserData, password: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-type">Tipo de Usuário</Label>
              <Select
                value={newUserData.type}
                onValueChange={(value) => setNewUserData({...newUserData, type: value})}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="paciente">Paciente</SelectItem>
                  <SelectItem value="medico">Médico</SelectItem>
                  <SelectItem value="farmacia">Farmácia</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddUserDialogOpen(false)}>Cancelar</Button>
            <Button onClick={confirmAddUser}>Adicionar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog de Excluir Usuário */}
      <Dialog open={isDeleteUserDialogOpen} onOpenChange={setIsDeleteUserDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Excluir Usuário</DialogTitle>
            <DialogDescription>
              Você tem certeza que deseja excluir permanentemente o usuário {selectedUser?.name}?
            </DialogDescription>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Esta ação não pode ser desfeita. Todos os dados associados a este usuário serão excluídos.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteUserDialogOpen(false)}>Cancelar</Button>
            <Button variant="destructive" onClick={confirmDeleteUser}>Excluir</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Admin;
