
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { User, Mail, Phone, MapPin, FileText, X, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import TreatmentSection from "@/components/TreatmentSection";
import { useToast } from "@/components/ui/use-toast";

const Profile = () => {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "João Silva",
    email: "joao.silva@email.com",
    phone: "(11) 98765-4321",
    address: "Rua das Flores, 123 - São Paulo, SP",
    avatar: "/placeholder.svg",
    medicalHistory: [
      {
        id: 1,
        date: "2024-03-15",
        type: "Consulta",
        description: "Checkup anual",
        doctor: "Dra. Maria Silva",
      },
      {
        id: 2,
        date: "2024-02-10",
        type: "Exame",
        description: "Hemograma completo",
        doctor: "Dr. Carlos Santos",
      },
    ],
  });

  const [editableData, setEditableData] = useState({ ...profileData });

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditableData({ ...editableData, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setProfileData(editableData);
    setIsEditing(false);
    toast({
      title: "Perfil atualizado",
      description: "Suas alterações foram salvas com sucesso!",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Informações do Perfil */}
          <div className="md:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex flex-col items-center mb-6">
                <div className="relative">
                  <Avatar className="w-24 h-24">
                    <AvatarImage
                      src={isEditing ? editableData.avatar : profileData.avatar}
                      alt={profileData.name}
                    />
                    <AvatarFallback>
                      {profileData.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <label
                      htmlFor="avatar-upload"
                      className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full cursor-pointer hover:bg-primary/90 transition-colors"
                    >
                      <User className="w-4 h-4" />
                      <input
                        id="avatar-upload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageUpload}
                      />
                    </label>
                  )}
                </div>
                {isEditing ? (
                  <Input
                    className="mt-4 text-center"
                    value={editableData.name}
                    onChange={(e) =>
                      setEditableData({ ...editableData, name: e.target.value })
                    }
                  />
                ) : (
                  <h2 className="text-xl font-semibold mt-4">{profileData.name}</h2>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex items-center text-gray-600">
                  <Mail className="w-4 h-4 mr-2" />
                  {isEditing ? (
                    <Input
                      value={editableData.email}
                      onChange={(e) =>
                        setEditableData({ ...editableData, email: e.target.value })
                      }
                    />
                  ) : (
                    <span>{profileData.email}</span>
                  )}
                </div>
                <div className="flex items-center text-gray-600">
                  <Phone className="w-4 h-4 mr-2" />
                  {isEditing ? (
                    <Input
                      value={editableData.phone}
                      onChange={(e) =>
                        setEditableData({ ...editableData, phone: e.target.value })
                      }
                    />
                  ) : (
                    <span>{profileData.phone}</span>
                  )}
                </div>
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  {isEditing ? (
                    <Input
                      value={editableData.address}
                      onChange={(e) =>
                        setEditableData({ ...editableData, address: e.target.value })
                      }
                    />
                  ) : (
                    <span>{profileData.address}</span>
                  )}
                </div>
              </div>

              {isEditing ? (
                <div className="flex gap-2 mt-6">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => setIsEditing(false)}
                  >
                    <X className="w-4 h-4 mr-2" />
                    Cancelar
                  </Button>
                  <Button className="w-full" onClick={handleSave}>
                    <Check className="w-4 h-4 mr-2" />
                    Salvar
                  </Button>
                </div>
              ) : (
                <Button className="w-full mt-6" onClick={() => setIsEditing(true)}>
                  Editar Perfil
                </Button>
              )}
            </div>
          </div>

          {/* Histórico Médico e Tratamento */}
          <div className="md:col-span-2">
            <div className="space-y-6">
              {/* Histórico Médico */}
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2 className="text-lg font-semibold mb-4">Histórico Médico</h2>
                <div className="space-y-4">
                  {profileData.medicalHistory.map((record) => (
                    <div
                      key={record.id}
                      className="border border-gray-100 rounded-lg p-4 hover:border-primary/20 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center">
                            <FileText className="w-4 h-4 mr-2 text-primary" />
                            <h3 className="font-medium">{record.type}</h3>
                          </div>
                          <p className="text-sm text-gray-600">
                            {record.description}
                          </p>
                          <p className="text-sm text-gray-600">
                            Médico: {record.doctor}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="text-sm text-gray-600">
                            {record.date}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Seção de Tratamento */}
              <TreatmentSection />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
