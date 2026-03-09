# MedSync - Documentação de Requisitos do Backend (Java)

Bem-vindo à documentação do backend do **MedSync**! Atualmente, o projeto possui um frontend funcional construído em React + Vite + TypeScript, utilizando dados simulados (mocks) nas páginas. O objetivo desta documentação é servir como um guia claro para desenvolvedores Java (focados em padrões Open Source) construírem a verdadeira API RESTful que dará vida ao aplicativo.

## 1. Visão Geral da Arquitetura
O MedSync é uma plataforma de saúde em três frentes principais:
- **Pacientes**: Podem visualizar prescrições, consultar histórico, buscar farmácias e reservar medicamentos médicos.
- **Médicos**: Podem gerenciar a agenda (consultas), emitir novas prescrições, visualizar histórico de pacientes e interagir por chat.
- **Farmácias (Parceiras)**: Podem gerenciar catálogo de produtos/medicamentos (estoque, preços) e visualizar pedidos ou reservas feitas por pacientes.

### Sugestão de Stack (Open Source)
- **Linguagem**: Java 17+
- **Framework Principal**: Spring Boot 3.x
- **Persistência**: Spring Data JPA / Hibernate
- **Banco de Dados**: PostgreSQL
- **Segurança**: Spring Security + JWT (JSON Web Tokens)
- **Build/Gerenciamento**: Maven
- **Documentação da API**: Swagger
- **Testes**: JUnit 5 + Mockito

---

## 2. Autenticação e Regras de Acesso (RBAC)
No frontend, o usuário seleciona ou entra com um perfil predefinido. A API precisará de um sistema de Login e Registro forte. As Rotas deverão ser protegidas utilizando tokens Bearer.

### Perfis / Roles (Enums)
- `ROLE_PATIENT` (Acesso às rotas do paciente `/app`, `/receitas`)
- `ROLE_DOCTOR` (Acesso às rotas `/medico/*`)
- `ROLE_PHARMACY` (Acesso às rotas `/farmacia/*` e `/parceiro/*`)

### Endpoints
* `POST /api/auth/register` - Criação de novos usuários (Nome, Email, Senha, e  Tipo `userType`).
* `POST /api/auth/login` - Validação de login (Email/Senha) com retorno de um **JWT Token** e da Role associada.
* `POST /api/auth/forgot-password` - Fluxo de recuperação de senha simulado no frontend.

---

## 3. Modelos de Domínio e DTOs Necessários

Os dados listados abaixo refletem exatamente o que as listagens e cards do frontend React exibem hoje utilizando propriedades simuladas.

### 3.1 User (Usuário Base)
Todos os atores do sistema originam-se daqui.
- `Long id`
- `String name`
- `String email`
- `String password` (Hash)
- `Role role` (PATIENT, DOCTOR, PHARMACY)

### 3.2 Product / Medication (Farmácia - Catálogo)
Baseado na tela `/farmacia/produtos`.
- `Long id`
- `String name` (Ex: "Dipirona 500mg")
- `String category` (Ex: Analgésico, Anti-hipertensivo)
- `BigDecimal price` (Preço de Venda)
- `BigDecimal cost` (Custo de compra)
- `Double margin`
- `Boolean active`
- `Long pharmacyId` (Foreign Key - Farmácia proprietária do produto)

### 3.3 Prescription (Médico / Paciente)
Baseado nas telas `/medico/prescricoes` e `/receitas`.
- `Long id`
- `String title` (Ex: "Prescrição - Antibiótico")
- `String description` (Instruções da dosagem e frequência)
- `LocalDate date` (Emissão)
- `String status` (Ex: PENDING, COMPLETED)
- `Long doctorId` (Foreign Key)
- `Long patientId` (Foreign Key)
- `String medicationQuery` (Medicação alvo da receita para buscar estoques ou simplificação via texto)

### 3.4 Appointment (Agendamentos Médico)
Baseado no `DoctorDashboard`.
- `Long id`
- `Long patientId` (Foreign Key)
- `Long doctorId` (Foreign Key)
- `LocalDateTime dateTime` (Data e Hora)
- `String type` (Tipos: "Consulta de rotina", "Retorno", "Emergência")
- `String status` (SCHEDULED, IN_PROGRESS, COMPLETED, CANCELED)

### 3.5 Patient Details (Histórico/Prontuário)
- `Long patientId` (Foreign Key - User -> PATIENT)
- `LocalDate lastVisit`
- `String condition` (Ex: "Hipertensão")
- `String status` (Ex: "Estável")

---

## 4. Rotas e Endpoints Principais (API Specification)

Abaixo estão as assinaturas e comportamentos REST esperados para dar cobertura ao App React.

### Produto (Catálogo da Farmácia)
- `GET /api/pharmacy/{id}/products` - Lista o catálogo usando DTOs formatados. Utilizado em `PharmacyProducts.tsx`.
- `POST /api/pharmacy/products` - Registra um produto. O Corpo exige `name`, `category`, `price`, `cost`, e `active`.
- `PUT /api/pharmacy/products/{id}` - Altera Produto existente via modal de Edit.
- `DELETE /api/pharmacy/products/{id}` - Delete lógico ou remoção estrita.

### Prescrições e Receitas
- `GET /api/patients/{id}/prescriptions` - Lista para a Dashboard do Paciente.
- `GET /api/doctors/{id}/prescriptions/pending` - Lista emissões ou validações pendentes para a interface do médico.
- `POST /api/prescriptions` - Médico cria nova prescrição ligada a um paciente.

### Agendamentos (Consultas)
- `GET /api/doctors/{id}/appointments/today` - Traz listagem do dia focada no componente de listagem do médico.

### Usuários e Relacionamentos
- `GET /api/doctors/{id}/patients/recent` - Traz o prontuário reduzido usado na aba "Pacientes" do DoctorDashboard.

---

## 5. Próximos Passos (Ação para Desenvolvedores)
1. Iniciar o projeto Spring Boot.
