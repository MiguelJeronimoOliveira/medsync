import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  CheckCircle2, 
  Plus, 
  Pill, 
  CalendarDays, 
  User, 
  ArrowRight, 
  Building2, 
  MessageSquare,
  Home as HomeIcon 
} from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  const [isHovering, setIsHovering] = useState<string | null>(null);

  // Feature cards data
  const features = [
    {
      id: "patients",
      icon: User,
      title: "Gerenciamento de pacientes",
      description: "Acesse e gerencie facilmente as informações dos pacientes em um único lugar."
    },
    {
      id: "prescriptions",
      icon: Pill,
      title: "Prescrições digitais",
      description: "Crie e envie prescrições digitais diretamente para farmácias parceiras."
    },
    {
      id: "appointments",
      icon: CalendarDays,
      title: "Agendamento integrado",
      description: "Organize sua agenda e permita que pacientes agendem consultas online."
    },
    {
      id: "pharmacies",
      icon: Building2,
      title: "Rede de farmácias",
      description: "Conecte-se com uma ampla rede de farmácias parceiras em todo o país."
    },
    {
      id: "telemedicine",
      icon: MessageSquare,
      title: "Telemedicina",
      description: "Realize consultas remotas através de nossa plataforma segura de telemedicina."
    }
  ];

  // Testimonials data
  const testimonials = [
    {
      name: "Dr. Carlos Silva",
      role: "Cardiologista",
      comment: "Esta plataforma revolucionou minha prática médica. Consigo gerenciar pacientes e prescrições de forma muito mais eficiente."
    },
    {
      name: "Maria Santos",
      role: "Paciente",
      comment: "Agora consigo agendar consultas, acessar minhas receitas e encontrar medicamentos sem sair de casa."
    },
    {
      name: "Farmácia Saúde Total",
      role: "Parceira",
      comment: "A integração com o sistema aumentou nossas vendas em 30% e melhorou significativamente nosso atendimento."
    }
  ];

  // Add a new section for quick navigation
  const quickNavigation = [
    { 
      icon: HomeIcon, 
      title: "Página Inicial", 
      description: "Acesse o painel principal", 
      path: "/home" 
    },
    // ... potentially add more quick navigation links
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                MedSync Nexus
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                A plataforma integrada que conecta médicos, pacientes e farmácias para um cuidado de saúde mais eficiente.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                onClick={() => navigate("/register")}
                className="animate-fade-in"
              >
                Começar agora <Plus className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => navigate("/login")}
                className="animate-fade-in"
              >
                Fazer login
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">
                Recursos
              </div>
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                Tudo o que você precisa em um só lugar
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Nossa plataforma integra todas as ferramentas necessárias para um sistema de saúde eficiente.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-start gap-6 md:gap-8 mt-8">
            {features.map((feature) => (
              <Card 
                key={feature.id}
                className="transition-all duration-200 hover:shadow-md group hover:border-primary/50"
                onMouseEnter={() => setIsHovering(feature.id)}
                onMouseLeave={() => setIsHovering(null)}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col space-y-2">
                    <div className="rounded-full bg-primary/10 p-3 w-12 h-12 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                    <div className={`pt-4 transition-opacity duration-200 ${isHovering === feature.id ? 'opacity-100' : 'opacity-0'}`}>
                      <Button variant="ghost" size="sm" className="p-0 h-auto">
                        Saiba mais <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">
                Benefícios
              </div>
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                Por que escolher nossa plataforma
              </h2>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            {[
              "Acesso imediato às prescrições médicas",
              "Verificação de disponibilidade em farmácias parceiras",
              "Histórico médico completo e integrado",
              "Consultas remotas via telemedicina",
              "Lembretes de medicação automatizados",
              "Agendamento de consultas online",
              "Comunicação segura entre médicos e pacientes",
              "Relatórios e análises detalhadas"
            ].map((benefit, index) => (
              <div key={index} className="flex items-start space-x-4">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-lg">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">
                Depoimentos
              </div>
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                O que nossos usuários dizem
              </h2>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gray-50">
                <CardContent className="p-6">
                  <div className="flex flex-col space-y-4">
                    <p className="italic text-muted-foreground">"{testimonial.comment}"</p>
                    <div>
                      <p className="font-medium">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Navigation Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">
                Navegação Rápida
              </div>
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                Acesso Rápido
              </h2>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-start gap-6 md:gap-8 mt-8">
            {quickNavigation.map((nav, index) => (
              <Card 
                key={index} 
                className="transition-all duration-200 hover:shadow-md group hover:border-primary/50 cursor-pointer"
                onClick={() => navigate(nav.path)}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col space-y-2">
                    <div className="rounded-full bg-primary/10 p-3 w-12 h-12 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <nav.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold">{nav.title}</h3>
                    <p className="text-muted-foreground">{nav.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary/10">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                Pronto para melhorar o atendimento médico?
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Junte-se a milhares de médicos, pacientes e farmácias que já estão transformando a saúde.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                onClick={() => navigate("/register")}
                className="animate-fade-in"
              >
                Criar conta gratuita
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => navigate("/login")}
                className="animate-fade-in"
              >
                Saiba mais
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-6 bg-gray-900 text-gray-100">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-medium mb-3">MedSync Nexus</h3>
              <p className="text-sm text-gray-400">
                Conectando médicos, pacientes e farmácias para um cuidado de saúde integrado e eficiente.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-3">Links</h3>
              <ul className="space-y-2">
                <li><Button variant="link" className="text-gray-400 p-0 h-auto hover:text-white">Sobre</Button></li>
                <li><Button variant="link" className="text-gray-400 p-0 h-auto hover:text-white">Recursos</Button></li>
                <li><Button variant="link" className="text-gray-400 p-0 h-auto hover:text-white">Parceiros</Button></li>
                <li><Button variant="link" className="text-gray-400 p-0 h-auto hover:text-white">Contato</Button></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-3">Contato</h3>
              <address className="text-sm text-gray-400 not-italic">
                <p>contato@medsyncnexus.com.br</p>
                <p>+55 (11) 1234-5678</p>
              </address>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-gray-800 text-center">
            <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} MedSync Nexus. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
