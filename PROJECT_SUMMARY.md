# 📅 CONTROLE DE AGENDA - Sistema Completo de Reuniões Comerciais

> **Status:** ✅ Completo e Pronto para Desenvolvimento  
> **Último Commit:** 2026-06-06

---

## 🎯 Visão Geral do Projeto

Sistema web full-stack para agendamento, monitoramento e análise de reuniões comerciais da equipe de vendas com **dashboard executivo em tempo real**, **visualização semanal** e **relatórios exportáveis**.

### Características Principais

✅ **Autenticação e Autorização**
- Login/Registro com JWT
- Roles: admin, manager, seller
- Senhas criptografadas com bcryptjs

✅ **Gestão de Reuniões**
- CRUD completo
- Filtros avançados (instituição, curso, cidade, tipo, status, período)
- Tipos: Presencial, Online, Híbrida
- Status: Agendada, Realizada, Cancelada, Reagendada

✅ **Dashboard Executivo**
- 9 métricas principais em tempo real
- 4 gráficos analíticos (Recharts)
- Filtro por período
- KPIs instantâneos

✅ **Agenda Semanal**
- Visualização em 5 colunas (seg-sex)
- Navegação entre semanas
- Status visual por cor

✅ **Metas Comerciais** (estrutura pronta)
- Metas semanais e mensais
- Indicadores de produtividade

✅ **Infra & DevOps**
- Docker & Docker Compose
- Ambiente pronto para produção
- Documentação completa

---

## 📊 Estrutura do Projeto

```
Controle-Agenda-Jairo/
├── 📁 backend/                    # API Node.js + Express
│   ├── src/
│   │   ├── config/database.ts     # Conexão PostgreSQL
│   │   ├── models/
│   │   │   ├── User.ts            # (id, name, email, password, role, active)
│   │   │   ├── Meeting.ts         # (id, date, institution, course, city, time, type, status)
│   │   │   └── Goal.ts            # (id, sellerId, weeklyGoal, monthlyGoal)
│   │   ├── controllers/
│   │   │   ├── authController.ts  # Login, Register
│   │   │   ├── meetingController.ts # CRUD + Weekly View
│   │   │   └── dashboardController.ts # Metrics, Charts
│   │   ├── routes/
│   │   │   ├── auth.ts
│   │   │   ├── meetings.ts
│   │   │   └── dashboard.ts
│   │   ├── middleware/
│   │   │   ├── auth.ts            # JWT + Role-based
│   │   │   └── errorHandler.ts
│   │   └── index.ts               # Express App
│   ├── package.json
│   ├── tsconfig.json
│   ├── Dockerfile
│   └── .env.example
│
├── 📁 frontend/                   # React + TypeScript
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LoginPage.tsx      # 🔐 Login & Register
│   │   │   ├── DashboardPage.tsx  # 📊 KPIs + Gráficos
│   │   │   ├── MeetingsPage.tsx   # 📋 CRUD de Reuniões
│   │   │   └── WeeklyPage.tsx     # 🗓️ Agenda Semanal
│   │   ├── components/
│   │   │   ├── Header.tsx         # Navegação
│   │   │   ├── MeetingModal.tsx   # Form Modal
│   │   │   └── MeetingTable.tsx   # Tabela com Actions
│   │   ├── services/
│   │   │   └── api.ts             # Axios Client
│   │   ├── context/
│   │   │   └── AuthContext.tsx    # Auth State
│   │   ├── hooks/
│   │   │   └── ProtectedRoute.tsx # Private Routes
│   │   ├── types/
│   │   │   └── index.ts           # TypeScript Interfaces
│   │   ├── styles/
│   │   │   └── globals.css        # Tailwind CSS
│   │   ├── App.tsx                # Router Setup
│   │   └── main.tsx
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── Dockerfile
│   └── index.html
│
├── 📁 docs/
│   ├── API.md                     # 📖 Documentação da API
│   ├── DATABASE.md                # 🗄️ Schema do Banco
│   └── SETUP.md                   # 🚀 Guia de Instalação
│
├── docker-compose.yml             # 🐳 Orquestração
├── README.md                      # 📘 Principal
├── CONTRIBUTING.md                # 🤝 Contribuições
├── LICENSE                        # ⚖️ MIT
└── .gitignore
```

---

## 🔌 API REST - Endpoints

### 🔐 Autenticação
```
POST   /api/auth/login              Login com email/senha
POST   /api/auth/register           Registrar novo usuário
```

### 📋 Reuniões
```
GET    /api/meetings                Listar (com filtros)
GET    /api/meetings/:id            Obter por ID
POST   /api/meetings                Criar nova
PUT    /api/meetings/:id            Atualizar
DELETE /api/meetings/:id            Deletar
GET    /api/meetings/weekly?...     Visualização semanal
```

### 📊 Dashboard
```
GET    /api/dashboard/metrics       KPIs principais
GET    /api/dashboard/by-day        Reuniões por dia
GET    /api/dashboard/by-type       Reuniões por tipo
GET    /api/dashboard/top-institutions  Top 10 instituições
GET    /api/dashboard/top-courses   Top 10 cursos
```

### 🏥 Health
```
GET    /api/health                  Health check
```

---

## 🏗️ Stack Tecnológico

### Backend
| Tecnologia | Versão | Propósito |
|-----------|--------|----------|
| **Node.js** | 18+ | Runtime |
| **Express.js** | ^4.18.2 | Framework Web |
| **TypeScript** | ^5.3.3 | Type Safety |
| **Sequelize** | ^6.35.2 | ORM |
| **PostgreSQL** | 15 | Banco de Dados |
| **JWT** | ^9.1.2 | Autenticação |
| **bcryptjs** | ^2.4.3 | Hash de Senhas |
| **ExcelJS** | ^4.4.0 | Export Excel |
| **PDFKit** | ^0.13.0 | Export PDF |

### Frontend
| Tecnologia | Versão | Propósito |
|-----------|--------|----------|
| **React** | ^18.2.0 | UI Framework |
| **TypeScript** | ^5.3.3 | Type Safety |
| **Vite** | ^5.0.8 | Build Tool |
| **React Router** | ^6.20.1 | Navegação |
| **Tailwind CSS** | ^3.3.6 | Styling |
| **Axios** | ^1.6.5 | HTTP Client |
| **Recharts** | ^2.10.3 | Gráficos |
| **date-fns** | ^2.30.0 | Manipulação de Datas |
| **Lucide React** | ^0.294.0 | Ícones |
| **React Hot Toast** | ^2.4.1 | Notificações |

### DevOps
| Tecnologia | Propósito |
|-----------|----------|
| **Docker** | Containerização |
| **Docker Compose** | Orquestração |
| **Git** | Controle de Versão |

---

## 🚀 Quick Start

### Com Docker (Recomendado)
```bash
# Clonar
git clone https://github.com/jairobatista28-dev/Controle-Agenda-Jairo.git
cd Controle-Agenda-Jairo

# Iniciar
docker-compose up -d

# Acessar
# Frontend: http://localhost:3001
# Backend: http://localhost:3000
```

### Sem Docker
```bash
# Backend
cd backend
cp .env.example .env
npm install
npm run dev

# Frontend (em outro terminal)
cd frontend
npm install
npm run dev

# Acessar
# Frontend: http://localhost:3001
# Backend: http://localhost:3000
```

### Primeiro Login
1. Clique em "Registre-se"
2. Preencha os dados
3. Login automático
4. Explore o dashboard!

---

## 📊 Métricas do Dashboard

### KPIs Principais
- ✅ **Total de Reuniões** - Todas as reuniões do período
- ✅ **Realizadas** - Reuniões com status "Realizada"
- ✅ **Agendadas** - Próximas reuniões
- ✅ **Canceladas** - Reuniões canceladas
- ✅ **Instituições** - Número de instituições únicas
- ✅ **Cursos** - Número de cursos únicos apresentados
- ✅ **Presenciais** - Total de reuniões presenciais
- ✅ **Online** - Total de reuniões online
- ✅ **Híbridas** - Total de reuniões híbridas

### Gráficos
1. 📈 **Reuniões por Dia da Semana** (Bar Chart)
2. 🥧 **Distribuição por Tipo** (Pie Chart)
3. 🏆 **Top 10 Instituições** (Ranking)
4. 🎓 **Cursos Mais Apresentados** (Ranking)

---

## 🗄️ Banco de Dados

### Tabelas

#### `users`
```
id (PK) | name | email (UNIQUE) | password (hashed) | role | active | createdAt | updatedAt
```

#### `meetings`
```
id (PK) | date | dayOfWeek | course | institution | city | responsibleId (FK)
time | type | status | observations | createdAt | updatedAt
```

#### `goals`
```
id (PK) | sellerId (FK) | weeklyGoal | monthlyGoal | week | month | year | createdAt | updatedAt
```

### Índices de Performance
- `meetings.date`
- `meetings.responsibleId`
- `meetings.institution`
- `goals.sellerId`

---

## 🔒 Segurança

✅ **Autenticação JWT**
- Tokens com expiração (7 dias por padrão)
- Refresh token logic pronto para implementação

✅ **Hash de Senhas**
- bcryptjs com salt rounds 10
- Nunca armazenar senhas em plain text

✅ **Validação de Entrada**
- Tipos TypeScript strict
- Validações no backend

✅ **Middleware de Segurança**
- Helmet (headers de segurança)
- CORS configurado
- Rate limiting (pronto para implementar)

✅ **Variáveis de Ambiente**
- `.env.example` sem valores sensíveis
- `.env` adicionado ao `.gitignore`

---

## 📚 Documentação

| Documento | Descrição |
|-----------|----------|
| [README.md](./README.md) | 📘 Este arquivo |
| [docs/API.md](./docs/API.md) | 📖 Documentação completa da API |
| [docs/DATABASE.md](./docs/DATABASE.md) | 🗄️ Schema e queries do banco de dados |
| [docs/SETUP.md](./docs/SETUP.md) | 🚀 Guia de instalação e configuração |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | 🤝 Guia de contribuição |

---

## 🛠️ Próximas Melhorias

### Curto Prazo
- [ ] Testes unitários (Jest)
- [ ] Testes de integração
- [ ] Validação com Zod/Yup
- [ ] Paginação nas listagens
- [ ] Busca full-text no PostgreSQL

### Médio Prazo
- [ ] Exportar para Excel/PDF
- [ ] Sistema de permissões mais granular
- [ ] Auditoria de ações
- [ ] Notificações em tempo real (WebSocket)
- [ ] Upload de arquivos

### Longo Prazo
- [ ] Mobile app (React Native)
- [ ] Power BI integration
- [ ] Machine Learning para previsões
- [ ] API GraphQL
- [ ] Microserviços

---

## 🤝 Como Contribuir

1. Fork o repositório
2. Crie uma branch (`git checkout -b feature/minhafeature`)
3. Commit suas mudanças (`git commit -m 'feat: descrição'`)
4. Push para a branch (`git push origin feature/minhafeature`)
5. Abra um Pull Request

Leia [CONTRIBUTING.md](./CONTRIBUTING.md) para mais detalhes.

---

## 📝 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](./LICENSE) para detalhes.

---

## 👨‍💻 Autor

**Jairo Batista**
- GitHub: [@jairobatista28-dev](https://github.com/jairobatista28-dev)
- Email: jairobatista28@gmail.com

---

## 🌟 Se gostou, deixe uma Star! ⭐

```
██╗  ██╗ ██████╗ ███╗   ██╗████████╗██████╗  ██████╗ ██╗     ███████╗ █████╗ ██████╗ ███╗   ██╗██████╗  █████╗ 
╚██╗██╔╝██╔═══██╗████╗  ██║╚══██╔══╝██╔══██╗██╔═══██╗██║     ██╔════╝██╔══██╗██╔════╝████╗  ██║██╔══██╗██╔══██╗
 ╚███╔╝ ██║   ██║██╔██╗ ██║   ██║   ██████╔╝██║   ██║██║     █████╗  ███████║██║     ██╔██╗ ██║██║  ██║███████║
 ██╔██╗ ██║   ██║██║╚██╗██║   ██║   ██╔══██╗██║   ██║██║     ██╔══╝  ██╔══██║██║     ██║╚██╗██║██║  ██║██╔══██║
██╔╝ ██╗╚██████╔╝██║ ╚████║   ██║   ██║  ██║╚██████╔╝███████╗███████╗██║  ██║╚██████╗██║ ╚████║██████╔╝██║  ██║
╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═══╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚══════╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═══╝╚═════╝ ╚═╝  ╚═╝
```

---

## 📞 Suporte

Tem dúvidas ou encontrou um bug? Abra uma [issue](https://github.com/jairobatista28-dev/Controle-Agenda-Jairo/issues)!

---

**Desenvolvido com ❤️ por Jairo Batista**
