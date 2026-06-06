# 📚 Documentação da API - Controle de Agenda

## 🔐 Autenticação

Todas as rotas exceto `/auth/**` requerem autenticação via JWT Bearer Token.

### Headers Obrigatórios
```
Authorization: Bearer seu_token_jwt_aqui
Content-Type: application/json
```

---

## 🔑 Endpoints de Autenticação

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "usuario@email.com",
  "password": "senha123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "João Silva",
    "email": "joao@email.com",
    "role": "seller"
  }
}
```

### Registrar
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "João Silva",
  "email": "joao@email.com",
  "password": "senha123"
}
```

**Response (201):**
Mesma estrutura do Login.

---

## 📅 Endpoints de Reuniões

### Listar Reuniões (com filtros)
```http
GET /api/meetings?institution=Faculdade&type=Presencial&status=Agendada&startDate=2026-01-01&endDate=2026-12-31
Authorization: Bearer token
```

**Query Parameters:**
- `institution` (string, opcional) - Filtrar por instituição
- `course` (string, opcional) - Filtrar por curso
- `city` (string, opcional) - Filtrar por cidade
- `type` (string, opcional) - Presencial | Online | Híbrida
- `status` (string, opcional) - Agendada | Realizada | Cancelada | Reagendada
- `startDate` (date, opcional) - YYYY-MM-DD
- `endDate` (date, opcional) - YYYY-MM-DD

**Response (200):**
```json
[
  {
    "id": 1,
    "date": "2026-06-15",
    "dayOfWeek": "Segunda-feira",
    "course": "Administração",
    "institution": "Faculdade ABC",
    "city": "São Paulo",
    "responsibleId": 1,
    "time": "09:00",
    "type": "Presencial",
    "status": "Agendada",
    "observations": "Primeira visita",
    "createdAt": "2026-06-05T10:30:00Z",
    "updatedAt": "2026-06-05T10:30:00Z",
    "responsible": {
      "id": 1,
      "name": "João Silva",
      "email": "joao@email.com",
      "role": "seller"
    }
  }
]
```

### Obter Reunião por ID
```http
GET /api/meetings/1
Authorization: Bearer token
```

**Response (200):** Mesmo objeto de reunião acima

### Criar Reunião
```http
POST /api/meetings
Authorization: Bearer token
Content-Type: application/json

{
  "date": "2026-06-15",
  "course": "Administração",
  "institution": "Faculdade ABC",
  "city": "São Paulo",
  "time": "09:00",
  "type": "Presencial",
  "status": "Agendada",
  "observations": "Primeira visita"
}
```

**Response (201):** Reunião criada

### Atualizar Reunião
```http
PUT /api/meetings/1
Authorization: Bearer token
Content-Type: application/json

{
  "status": "Realizada",
  "observations": "Reunião realizada com sucesso"
}
```

**Response (200):** Reunião atualizada

### Deletar Reunião
```http
DELETE /api/meetings/1
Authorization: Bearer token
```

**Response (200):**
```json
{
  "message": "Reunião deletada com sucesso"
}
```

### Visualização Semanal
```http
GET /api/meetings/weekly?startDate=2026-06-09
Authorization: Bearer token
```

**Response (200):**
```json
{
  "Segunda-feira": [
    { /* reunião */ }
  ],
  "Terça-feira": [],
  "Quarta-feira": [],
  "Quinta-feira": [],
  "Sexta-feira": []
}
```

---

## 📊 Endpoints do Dashboard

### Métricas Principais
```http
GET /api/dashboard/metrics?startDate=2026-01-01&endDate=2026-12-31
Authorization: Bearer token
```

**Response (200):**
```json
{
  "totalMeetings": 45,
  "completedMeetings": 38,
  "scheduledMeetings": 5,
  "cancelledMeetings": 2,
  "uniqueInstitutions": 12,
  "uniqueCourses": 6,
  "inPersonMeetings": 25,
  "onlineMeetings": 15,
  "hybridMeetings": 5
}
```

### Reuniões por Dia da Semana
```http
GET /api/dashboard/by-day?startDate=2026-01-01&endDate=2026-12-31
Authorization: Bearer token
```

**Response (200):**
```json
{
  "Segunda-feira": 10,
  "Terça-feira": 8,
  "Quarta-feira": 9,
  "Quinta-feira": 11,
  "Sexta-feira": 7
}
```

### Reuniões por Tipo
```http
GET /api/dashboard/by-type?startDate=2026-01-01&endDate=2026-12-31
Authorization: Bearer token
```

**Response (200):**
```json
{
  "Presencial": 25,
  "Online": 15,
  "Híbrida": 5
}
```

### Top Instituições
```http
GET /api/dashboard/top-institutions?startDate=2026-01-01&endDate=2026-12-31
Authorization: Bearer token
```

**Response (200):**
```json
[
  { "institution": "Faculdade ABC", "count": 8 },
  { "institution": "Escola XYZ", "count": 6 },
  { "institution": "Instituto Alfa", "count": 5 }
]
```

### Top Cursos
```http
GET /api/dashboard/top-courses?startDate=2026-01-01&endDate=2026-12-31
Authorization: Bearer token
```

**Response (200):**
```json
[
  { "course": "Administração", "count": 12 },
  { "course": "Enfermagem", "count": 10 },
  { "course": "Engenharia", "count": 8 }
]
```

---

## 🔄 Health Check

```http
GET /api/health
```

**Response (200):**
```json
{
  "status": "ok",
  "timestamp": "2026-06-06T02:54:57Z"
}
```

---

## ⚠️ Códigos de Erro

| Código | Descrição |
|--------|----------|
| 400 | Requisição inválida - Dados obrigatórios faltando |
| 401 | Não autenticado - Token inválido ou ausente |
| 403 | Acesso negado - Permissão insuficiente |
| 404 | Não encontrado - Recurso não existe |
| 409 | Conflito - Email já cadastrado |
| 500 | Erro interno do servidor |

---

## 🧪 Exemplos com cURL

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "senha123"
  }'
```

### Criar Reunião
```bash
curl -X POST http://localhost:3000/api/meetings \
  -H "Authorization: Bearer seu_token" \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2026-06-15",
    "course": "Administração",
    "institution": "Faculdade ABC",
    "city": "São Paulo",
    "time": "09:00",
    "type": "Presencial",
    "status": "Agendada"
  }'
```

### Listar Reuniões com Filtro
```bash
curl -X GET "http://localhost:3000/api/meetings?type=Presencial&status=Agendada" \
  -H "Authorization: Bearer seu_token"
```

### Obter Dashboard
```bash
curl -X GET "http://localhost:3000/api/dashboard/metrics?startDate=2026-01-01&endDate=2026-12-31" \
  -H "Authorization: Bearer seu_token"
```
