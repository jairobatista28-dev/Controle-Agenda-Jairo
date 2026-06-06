# 🚀 Guia de Instalação e Configuração

## 📋 Pré-requisitos

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **PostgreSQL** 14+ ([Download](https://www.postgresql.org/))
- **npm** ou **yarn**
- **Git**
- **Docker** (opcional, para containerização)

---

## 🏃 Quick Start (Recomendado - Docker)

### 1. Clonar o Repositório
```bash
git clone https://github.com/jairobatista28-dev/Controle-Agenda-Jairo.git
cd Controle-Agenda-Jairo
```

### 2. Configurar Variáveis de Ambiente
```bash
cd backend
cp .env.example .env
# Editar .env se necessário
cd ..
```

### 3. Iniciar com Docker Compose
```bash
docker-compose up -d
```

Espere até que todos os containers estejam saudáveis:
```bash
docker-compose ps
```

### 4. Acessar a Aplicação

- **Frontend:** http://localhost:3001
- **Backend API:** http://localhost:3000
- **Banco de Dados:** localhost:5432

---

## ⚙️ Instalação Manual (Sem Docker)

### 1. Clonar o Repositório
```bash
git clone https://github.com/jairobatista28-dev/Controle-Agenda-Jairo.git
cd Controle-Agenda-Jairo
```

### 2. Configurar Backend

#### 2.1 Instalar Dependências
```bash
cd backend
npm install
```

#### 2.2 Configurar Variáveis de Ambiente
```bash
cp .env.example .env
```

Editar `backend/.env`:
```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=controle_agenda
DB_USER=postgres
DB_PASSWORD=sua_senha_postgres
DB_DIALECT=postgres

# Server
NODE_ENV=development
PORT=3000

# JWT
JWT_SECRET=sua_chave_secreta_muito_segura_aqui
JWT_EXPIRE=7d
```

#### 2.3 Criar Banco de Dados (PostgreSQL)
```bash
# Conectar ao PostgreSQL
psql -U postgres

# Criar banco de dados
CREATE DATABASE controle_agenda;

# Sair
\q
```

#### 2.4 Iniciar Backend
```bash
# Ainda em backend/
npm run dev
```

Você deve ver:
```
✓ Conectado ao banco de dados
✓ Modelos sincronizados
✓ Servidor rodando na porta 3000
  http://localhost:3000
```

### 3. Configurar Frontend

#### 3.1 Em outro terminal, navegar para frontend
```bash
cd frontend
npm install
```

#### 3.2 Iniciar Frontend
```bash
npm run dev
```

Você verá:
```
  VITE v5.0.8  ready in 123 ms

  ➜  Local:   http://localhost:3001
  ➜  press h to show help
```

---

## 🧪 Primeiro Uso

### 1. Acessar a Aplicação
```
http://localhost:3001
```

### 2. Registrar Conta
- Clique em "Registre-se"
- Preencha Nome, Email e Senha
- Clique em "Registrar"

### 3. Fazer Login
- Email: seu_email@email.com
- Senha: sua_senha

### 4. Explorar o Sistema
- **Dashboard:** Visualize métricas e gráficos
- **Reuniões:** Crie, edite e gerencie reuniões
- **Agenda Semanal:** Visualize as reuniões da semana

---

## 🛠️ Scripts Úteis

### Backend
```bash
cd backend

# Desenvolvimento
npm run dev              # Iniciar com hot-reload

# Build e Deploy
npm run build           # Compilar TypeScript
npm start               # Iniciar em produção

# Banco de Dados
npm run migration:generate  # Gerar nova migração
npm run migration:run       # Executar migrações
npm run migration:undo      # Desfazer migração
npm run seed:run            # Executar seeds

# Testes
npm test                # Rodar testes
```

### Frontend
```bash
cd frontend

# Desenvolvimento
npm run dev             # Iniciar servidor dev

# Build
npm run build           # Build para produção
npm run preview         # Preview do build

# Lint
npm run lint            # Verificar linting
```

---

## 🐳 Docker - Comandos Úteis

```bash
# Iniciar containers
docker-compose up -d

# Parar containers
docker-compose down

# Ver logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Executar comando no container
docker-compose exec backend npm run migration:run

# Reconstruir images
docker-compose up -d --build

# Limpar tudo (aviso: deleta banco de dados!)
docker-compose down -v
```

---

## 🔐 Variáveis de Ambiente

### Backend

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `NODE_ENV` | environment (development/production) | development |
| `PORT` | Porta do servidor | 3000 |
| `DB_HOST` | Host do PostgreSQL | localhost |
| `DB_PORT` | Porta do PostgreSQL | 5432 |
| `DB_NAME` | Nome do banco de dados | controle_agenda |
| `DB_USER` | Usuário PostgreSQL | postgres |
| `DB_PASSWORD` | Senha PostgreSQL | postgres |
| `DB_DIALECT` | Dialect Sequelize | postgres |
| `JWT_SECRET` | Chave secreta JWT | ❌ Obrigatória |
| `JWT_EXPIRE` | Expiração do token | 7d |

### Frontend

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `VITE_API_URL` | URL base da API | http://localhost:3000 |

---

## 🚨 Troubleshooting

### Erro: "Cannot connect to database"
```bash
# Verificar se PostgreSQL está rodando
# Windows
sc query PostgreSQL

# macOS
brew services list | grep postgres

# Linux
sudo systemctl status postgresql
```

### Erro: "Port 3000 already in use"
```bash
# Encontrar e matar processo na porta 3000
# Linux/macOS
lsof -ti:3000 | xargs kill -9

# Windows (PowerShell)
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
```

### Erro: "ENOENT: no such file or directory"
```bash
# Instalar dependências novamente
rm -rf node_modules package-lock.json
npm install
```

### Erro: Migrations falhando
```bash
# Resetar banco de dados (cuidado!)
cd backend
npm run migration:undo:all
npm run migration:run
```

---

## 📚 Próximos Passos

1. Ler [Documentação da API](./API.md)
2. Ler [Esquema do Banco de Dados](./DATABASE.md)
3. Explorar código em `backend/src` e `frontend/src`
4. Contribuir com melhorias!

---

## 💬 Suporte

Para dúvidas ou problemas, abra uma [issue](https://github.com/jairobatista28-dev/Controle-Agenda-Jairo/issues) no repositório.
