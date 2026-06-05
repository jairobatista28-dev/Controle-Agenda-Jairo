# 📅 Controle de Agenda - Sistema de Reuniões Comerciais

Sistema completo para agendamento, monitoramento e análise de reuniões comerciais da equipe de vendas com dashboard gerencial em tempo real.

## 📋 Características Principais

- ✅ Cadastro de reuniões com múltiplos tipos (Presencial, Online, Híbrida)
- 📊 Dashboard executivo com KPIs em tempo real
- 📈 Gráficos analíticos (por dia, tipo, instituição, curso)
- 🗓️ Visualização semanal de agenda
- 📋 Filtros avançados e relatórios exportáveis (Excel/PDF)
- 👥 Controle de produtividade por vendedor
- 🎯 Acompanhamento de metas comerciais

## 🏗️ Estrutura do Projeto

```
Controle-Agenda-Jairo/
├── backend/                 # API Node.js + Express
│   ├── src/
│   │   ├── config/         # Configurações
│   │   ├── controllers/    # Lógica de negócio
│   │   ├── models/         # Modelos de dados
│   │   ├── routes/         # Rotas da API
│   │   ├── middleware/     # Middlewares
│   │   ├── utils/          # Funções utilitárias
│   │   └── index.ts        # Entrada da aplicação
│   ├── migrations/         # Migrações do banco
│   ├── .env.example
│   └── package.json
│
├── frontend/                # Aplicação React
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── utils/
│   │   ├── styles/
│   │   ├── types/
│   │   └── App.tsx
│   └── package.json
│
├── docs/                    # Documentação
├── .gitignore
└── docker-compose.yml
```

## 🚀 Quick Start

### Pré-requisitos
- Node.js 18+
- PostgreSQL 14+
- npm ou yarn

## 📝 Licença

MIT
