# 🗄️ Esquema do Banco de Dados

## Visão Geral

O banco de dados PostgreSQL é estruturado com 3 tabelas principais e suas relacionamentos:

```
USERS (1) -----> (N) MEETINGS
  |
INDICES: id (PK), email (UNIQUE)
  |
  +-------> (N) GOALS
            ÍNDICES: id (PK), sellerId (FK)
```

---

## Tabela: users

**Descrição:** Armazena informações dos usuários do sistema

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'manager', 'seller') DEFAULT 'seller',
  active BOOLEAN DEFAULT true,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Campos

| Campo | Tipo | Nullable | Descrição |
|-------|------|----------|----------|
| `id` | SERIAL | ❌ | ID único (PK) |
| `name` | VARCHAR(255) | ❌ | Nome do usuário |
| `email` | VARCHAR(255) | ❌ | Email único para login |
| `password` | VARCHAR(255) | ❌ | Senha criptografada com bcryptjs |
| `role` | ENUM | ❌ | Papel no sistema (admin/manager/seller) |
| `active` | BOOLEAN | ❌ | Status ativo/inativo |
| `createdAt` | TIMESTAMP | ❌ | Data de criação |
| `updatedAt` | TIMESTAMP | ❌ | Última atualização |

### Índices
- **PK:** `id`
- **UNIQUE:** `email`

---

## Tabela: meetings

**Descrição:** Armazena informações sobre as reuniões comerciais

```sql
CREATE TABLE meetings (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  dayOfWeek VARCHAR(20) NOT NULL,
  course VARCHAR(255) NOT NULL,
  institution VARCHAR(255) NOT NULL,
  city VARCHAR(255) NOT NULL,
  responsibleId INTEGER NOT NULL,
  time TIME NOT NULL,
  type ENUM('Presencial', 'Online', 'Híbrida') NOT NULL,
  status ENUM('Agendada', 'Realizada', 'Cancelada', 'Reagendada') DEFAULT 'Agendada',
  observations TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (responsibleId) REFERENCES users(id)
);

CREATE INDEX idx_meetings_date ON meetings(date);
CREATE INDEX idx_meetings_responsibleId ON meetings(responsibleId);
CREATE INDEX idx_meetings_institution ON meetings(institution);
```

### Campos

| Campo | Tipo | Nullable | Descrição |
|-------|------|----------|----------|
| `id` | SERIAL | ❌ | ID único (PK) |
| `date` | DATE | ❌ | Data da reunião |
| `dayOfWeek` | VARCHAR(20) | ❌ | Dia da semana (gerado automaticamente) |
| `course` | VARCHAR(255) | ❌ | Curso apresentado |
| `institution` | VARCHAR(255) | ❌ | Nome da instituição |
| `city` | VARCHAR(255) | ❌ | Cidade |
| `responsibleId` | INTEGER | ❌ | ID do responsável (FK → users) |
| `time` | TIME | ❌ | Horário da reunião |
| `type` | ENUM | ❌ | Tipo de reunião (Presencial/Online/Híbrida) |
| `status` | ENUM | ❌ | Status atual da reunião |
| `observations` | TEXT | ✅ | Observações adicionais |
| `createdAt` | TIMESTAMP | ❌ | Data de criação |
| `updatedAt` | TIMESTAMP | ❌ | Última atualização |

### Índices
- **PK:** `id`
- **FK:** `responsibleId` → `users(id)`
- **Índices de Performance:**
  - `date`
  - `responsibleId`
  - `institution`

---

## Tabela: goals

**Descrição:** Armazena as metas comerciais por vendedor

```sql
CREATE TABLE goals (
  id SERIAL PRIMARY KEY,
  sellerId INTEGER NOT NULL,
  weeklyGoal INTEGER DEFAULT 0,
  monthlyGoal INTEGER DEFAULT 0,
  week INTEGER NOT NULL,
  month INTEGER NOT NULL,
  year INTEGER NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (sellerId) REFERENCES users(id)
);
```

### Campos

| Campo | Tipo | Nullable | Descrição |
|-------|------|----------|----------|
| `id` | SERIAL | ❌ | ID único (PK) |
| `sellerId` | INTEGER | ❌ | ID do vendedor (FK → users) |
| `weeklyGoal` | INTEGER | ❌ | Meta semanal de reuniões |
| `monthlyGoal` | INTEGER | ❌ | Meta mensal de reuniões |
| `week` | INTEGER | ❌ | Número da semana (1-53) |
| `month` | INTEGER | ❌ | Número do mês (1-12) |
| `year` | INTEGER | ❌ | Ano |
| `createdAt` | TIMESTAMP | ❌ | Data de criação |
| `updatedAt` | TIMESTAMP | ❌ | Última atualização |

### Índices
- **PK:** `id`
- **FK:** `sellerId` → `users(id)`

---

## Relacionamentos

### User → Meetings (1:N)
- Um usuário pode ter múltiplas reuniões
- Campo de relacionamento: `responsibleId` em `meetings`
- Cascata: Deletar usuário não deleta reuniões (restrict)

### User → Goals (1:N)
- Um usuário pode ter múltiplas metas
- Campo de relacionamento: `sellerId` em `goals`
- Cascata: Deletar usuário não deleta metas (restrict)

---

## Exemplo de Query de Análise

### Reuniões por Instituição
```sql
SELECT 
  institution,
  COUNT(*) as total,
  COUNT(CASE WHEN status = 'Realizada' THEN 1 END) as realizadas,
  COUNT(CASE WHEN type = 'Presencial' THEN 1 END) as presenciais
FROM meetings
WHERE date BETWEEN '2026-01-01' AND '2026-12-31'
GROUP BY institution
ORDER BY total DESC;
```

### Performance por Vendedor
```sql
SELECT 
  u.id,
  u.name,
  COUNT(m.id) as total_reunioes,
  COUNT(CASE WHEN m.status = 'Realizada' THEN 1 END) as reunioes_realizadas,
  g.weeklyGoal,
  g.monthlyGoal,
  ROUND(
    (COUNT(CASE WHEN m.status = 'Realizada' THEN 1 END)::DECIMAL / 
     NULLIF(g.monthlyGoal, 0)) * 100, 2
  ) as percentual_meta
FROM users u
LEFT JOIN meetings m ON u.id = m.responsibleId
LEFT JOIN goals g ON u.id = g.sellerId AND g.month = EXTRACT(MONTH FROM CURRENT_DATE)
WHERE u.role = 'seller'
GROUP BY u.id, u.name, g.weeklyGoal, g.monthlyGoal;
```

---

## Migrações

As migrações são executadas automaticamente ao iniciar o servidor (via `sequelize.sync()`).

Para criar migrações manuais:

```bash
cd backend
npm run migration:generate -- --name add_campo_reunioes
npm run migration:run
```
