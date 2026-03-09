# MedSync - Documentação do Frontend (React + Vite)

Bem-vindo à documentação do frontend do **MedSync**! Este documento detalha a arquitetura, bibliotecas utilizadas, padrões de componentes e organização de diretórios do projeto. O objetivo é ajudar desenvolvedores frontend e backend a entenderem a atual estrutura e como expandi-la no futuro.

---

## 1. Visão Geral e Tech Stack

O frontend do MedSync foi construído priorizando performance, reutilização de componentes e uma interface de usuário rica. Como um projeto Open Source, as seguintes tecnologias compõem a fundação do projeto:

- **Framework Core**: React (v18)
- **Bundler e Dev Server**: Vite (SWC Loader)
- **Linguagem**: TypeScript (Strict mode)
- **Roteamento**: React Router DOM (v6)
- **Estilização**: Tailwind CSS (PostCSS)
- **Component Library**: shadcn/ui (Baseado no Radix UI)
- **Ícones**: Lucide React
- **Gerenciamento de Requisições (Futuro)**: TanStack React Query (v5)

---

## 2. Estrutura de Diretórios e Arquitetura

O projeto segue a estrutura padrão promovida pelo Vite, combinada com a separação por domínios, facilitando o isolamento de componentes.

```text
src/
├── components/          # Componentes reutilizáveis
│   ├── doctor/          # Componentes específicos da visão do médico
│   ├── partner/         # Componentes da visão de farmácia (Dashboard estendido)
│   └── ui/              # Componentes base do shadcn/ui (Botões, Inputs, Dialogs, etc)
├── hooks/               # Custom React Hooks (gerenciamento de estado complexo, toasts)
├── lib/                 # Funções utilitárias (ex: `cn` para mesclar classes Tailwind)
├── pages/               # Componentes de página (Views roteadas por URL)
│   ├── doctor/          # Sub-páginas da visão do médico
│   ├── farmacias/       # Visões que o paciente tem para ver farmácias
│   ├── partner/         # Configurações do administrador de farmácia
│   └── pharmacy/        # Operações internas de farmácia (Estoque, Caixa, Vendas)
├── App.tsx              # Ponto de entrada das rotas declarativas
├── index.css            # Diretivas do Tailwind e variáveis CSS (Design System)
└── main.tsx             # Root Render do React
```

---

## 3. Padrões de Componentes e Estilização

### 3.1 Design System com Tailwind e Shadcn/UI
O design do MedSync foca em coerência visual através do arquivo `tailwind.config.ts`, que define extensões de cores semânticas como `primary`, `secondary`, `destructive` e `accent`. O arquivo `index.css` lida com as raízes CSS (`:root`) implementando HSL base colors e forçando a base da UI.

A integração dos componentes de entrada é facilitada pelo arquivo `src/lib/utils.ts` (criado pelo shadcn):
```typescript
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### 3.2 Gerenciamento de Estado
Atualmente, a aplicação **não utiliza um gerenciador global de estados engessado como Redux**. O fluxo de dados lida com:
- **Estados Locais**: Usando `useState` para formulários e renderização de modais (ex: Dialogs nos Produtos).
- **Context API**: Fornecido internamente pelos componentes do shadcn/ui (como o Toaster e formulários complexos).
- **Dados Estáticos (Mocks)**: Diversas telas geram arrays de objetos localmente (`const [products, setProducts] = useState([...])`) para simular o comportamento de uma API real.

### 3.3 Formulários
Formulários são, na sua totalidade, controlados em interfaces usando inputs estilizados do shadcn. Em telas futuras mais abstratas, a aplicação tem os recursos prontos importando `react-hook-form` em conjunto com esquemas de validação do banco `Zod` (`@hookform/resolvers`).

---

## 4. Roteamento e Modulos (`App.tsx`)

O roteamento (`React Router DOM`) segmenta a aplicação em perfis de usuários com pontos de entrada modulares, conforme configurado em `src/App.tsx`.

1. **Visitante (Landing)**
   - `/` - Landing Page / Home (`index.tsx`)
   - `/login` e `/register` - Telas de autenticação.

2. **Paciente (`ROLE_PATIENT`)**
   - Possui rotas envolventes encabeçadas pelo componente compartilhado `<Navigation />`.
   - Inclui: `/perfil`, `/receitas`, `/farmacias`, `/medicamentos-reservados`.

3. **Médico (`ROLE_DOCTOR`)**
   - Inicia no `/medico` via `DoctorDashboard`.
   - Inclui sub-páginas exclusivas como `/medico/prescricoes`, `/medico/agendamento`, e `/medico/consulta`.

4. **Fazenda/Parceiro (`ROLE_PHARMACY`)**
   - Acesso a operações de dashboard e caixa usando `/farmacia/*` e `/parceiro/*`.
   - Inclui telas detalhadas como controle em `/farmacia/produtos` ou fluxos de caixa em `/farmacia/caixa`.

---

## 5. Autenticação de Teste (Mock de Login)

O projeto não possui um banco de dados de usuários predefinido para validação de senha, pois o painel de autenticação atual (`/login`) é uma simulação (mock) de frontend para testes. Ele possui um sistema de roteamento inteligente baseado no e-mail digitado (qualquer senha é aceita).

Para testar os diferentes fluxos da aplicação, utilize a seguinte regra no campo de e-mail ao realizar o login:

- **Visão de Farmácia/Parceiro**: O e-mail deve conter a palavra `farmacia` (Ex: `admin@farmacia.com`). Redireciona para `/farmacia/produtos`.
- **Visão de Médico**: O e-mail deve conter a palavra `medico` (Ex: `teste@medico.com`). Redireciona para `/medico/agendamento`.
- **Visão de Paciente (Padrão)**: Qualquer e-mail que não contenha as palavras acima (Ex: `joao@email.com`). Redireciona para a página inicial (`/`).

---

## 6. Como Instalar e Rodar o Projeto

Siga os passos abaixo para configurar e executar a interface do MedSync no seu ambiente de desenvolvimento.

### Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada)
- npm, yarn ou pnpm

### Passos

1. **Acesse o diretório do projeto**:
   ```bash
   cd medsync
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Inicie o servidor local de desenvolvimento**:
   ```bash
   npm run dev
   ```

4. **Acesse a aplicação**:
   Abra o seu navegador e acesse a URL que será exibida no seu terminal (geralmente `http://localhost:8080`)

---

## 7. Próximos Passos (Ação para Desenvolvedores)
1. Leia o arquivo `BACKEND_REQUERIMENTS.md` para saber com o que contruibuir para o projeto.

