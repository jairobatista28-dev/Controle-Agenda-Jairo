# 🔧 Troubleshooting - Guia de Resolução de Erros

## 🚨 Erro Comum 1: "Cannot connect to database"

### Sintoma
```
✗ Erro ao iniciar servidor: connect ECONNREFUSED 127.0.0.1:5432
```

### Solução

#### Com Docker Compose
```bash
# Verificar se o container do PostgreSQL está rodando
docker-compose ps

# Se não estiver, reiniciar
docker-compose down
docker-compose up -d

# Aguardar 10-15 segundos para o PostgreSQL iniciar
```

#### Sem Docker (PostgreSQL Local)
```bash
# Windows - Verificar serviço
sc query PostgreSQL

# macOS - Iniciar PostgreSQL
brew services start postgresql

# Linux - Iniciar PostgreSQL
sudo systemctl start postgresql
```

#### Verificar Credenciais em backend/.env
```env
DB_HOST=localhost      # ou 'postgres' se usar Docker
DB_PORT=5432
DB_NAME=controle_agenda
DB_USER=postgres
DB_PASSWORD=postgres   # Deve corresponder ao container ou instalação local
```

---

## 🚨 Erro Comum 2: "Port 3000 already in use"

### Sintoma
```
error: listen EADDRINUSE :::3000
```

### Solução

#### Encontrar o processo usando a porta

**Linux/macOS:**
```bash
lsof -ti:3000
# Saída: 12345

# Matar o processo
kill -9 12345

# Ou diretamente
lsof -ti:3000 | xargs kill -9
```

**Windows (PowerShell):**
```powershell
Get-NetTCPConnection -LocalPort 3000 | Select-Object OwningProcess

# Matar o processo (substitua PID)
Stop-Process -Id <PID> -Force

# Ou usar: netstat -ano | findstr :3000
```

#### Usar porta diferente
```bash
# Backend
PORT=3002 npm run dev

# Frontend (vite.config.ts)
server: {
  port: 3002
}
```

---

## 🚨 Erro Comum 3: "CORS Error"

### Sintoma
```
Access to XMLHttpRequest at 'http://localhost:3000/api/...' 
from origin 'http://localhost:3001' has been blocked by CORS policy
```

### Solução

#### Verificar backend/src/index.ts
```typescript
app.use(cors()); // Deve estar presente
```

#### Ou configurar CORS específico
```typescript
app.use(cors({
  origin: 'http://localhost:3001',
  credentials: true
}));
```

#### Verificar vite.config.ts
```typescript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:3000',
      changeOrigin: true,
    },
  },
}
```

---

## 🚨 Erro Comum 4: "Module not found"

### Sintoma
```
Error: Cannot find module 'express'
```

### Solução

```bash
# Limpar node_modules e reinstalar
cd backend
rm -rf node_modules package-lock.json
npm install

# Mesmo para frontend
cd ../frontend
rm -rf node_modules package-lock.json
npm install
```

---

## 🚨 Erro Comum 5: "Tela em branco no Frontend"

### Sintoma
Frontend carrega, mas fica em branco ou mostra erro

### Verificação

1. **Abrir Console do Navegador (F12)**
   - Procurar por erros em vermelho
   - Copiar a mensagem de erro completa

2. **Verificar se Backend está rodando**
   ```bash
   curl http://localhost:3000/api/health
   # Deve retornar: {"status":"ok","timestamp":"..."}
   ```

3. **Verificar arquivo .env do Frontend**
   - Criar `frontend/.env.local` se necessário
   ```env
   VITE_API_URL=http://localhost:3000
   ```

4. **Limpar cache**
   ```bash
   # Limpar node_modules
   cd frontend
   rm -rf node_modules .vite dist
   npm install
   npm run dev
   ```

---

## 🚨 Erro Comum 6: "npm run dev" não funciona

### Sintoma
```
'npm' is not recognized as an internal or external command
```

### Solução

1. **Verificar Node.js instalado**
   ```bash
   node --version   # Deve ser v18 ou superior
   npm --version
   ```

2. **Se não tiver Node.js**
   - Download: https://nodejs.org/
   - Instalar versão LTS (18+)
   - Reiniciar terminal

3. **Verificar PATH**
   ```bash
   # Linux/macOS
   which npm
   
   # Windows
   where npm
   ```

---

## 🚨 Erro Comum 7: "Docker container exits immediately"

### Sintoma
```
Status: Exited (1)
```

### Solução

```bash
# Ver logs do container
docker-compose logs backend

# Reconstruir imagem
docker-compose down
docker-compose up -d --build

# Aguardar PostgreSQL estar saudável
docker-compose ps
```

---

## 🚨 Erro Comum 8: "Login fails - JWT error"

### Sintoma
```
Erro ao fazer login: Token inválido
```

### Verificação

1. **Verificar JWT_SECRET em backend/.env**
   ```env
   JWT_SECRET=sua_chave_secreta_muito_segura_aqui
   ```
   - Não deixar em branco
   - Deve ser a mesma entre reinicializações

2. **Verificar se o usuário foi criado no banco**
   ```bash
   # Conectar ao PostgreSQL
   psql -U postgres -d controle_agenda
   SELECT * FROM users;
   ```

3. **Limpar localStorage e tentar novamente**
   ```javascript
   // No console do navegador
   localStorage.clear();
   // F5 para recarregar
   ```

---

## 🚨 Erro Comum 9: "Database migration error"

### Sintoma
```
Sequelize error: relation "users" does not exist
```

### Solução

```bash
# Resetar banco de dados (CUIDADO: deleta todos os dados)
cd backend

# Sequelize auto-sync (automático ao iniciar)
# Mas se precisar forçar:
npm run dev

# Se ainda não funcionar, deletar banco e recriar
# PostgreSQL:
psql -U postgres
DROP DATABASE controle_agenda;
CREATE DATABASE controle_agenda;
\q

# Reiniciar backend
npm run dev
```

---

## 🚨 Erro Comum 10: "Cannot GET /"

### Sintoma
```
Ao acessar http://localhost:3001 ou http://localhost:3000
Cannot GET /
```

### Solução

**Frontend (3001):**
```bash
# Deve estar rodando Vite dev server
cd frontend
npm run dev

# Verificar se está ouvindo na porta correta
# Output deve mostrar: http://localhost:3001
```

**Backend (3000):**
```bash
# Backend não tem rota raiz, mas deve ter /api/health
curl http://localhost:3000/api/health

# Se erro, backend não está rodando
cd backend
npm run dev
```

---

## ✅ Checklist de Diagnóstico

Antes de relatar um problema, execute:

```bash
# 1. Verificar Node.js
node --version    # v18+
npm --version     # 9+

# 2. Verificar PostgreSQL (se sem Docker)
psql --version

# 3. Verificar se portas estão livres
lsof -i :3000
lsof -i :3001
lsof -i :5432

# 4. Verificar dependências
cd backend && npm list
cd ../frontend && npm list

# 5. Testar Backend
curl http://localhost:3000/api/health

# 6. Verificar logs
cd frontend && npm run dev  # Deve compilar sem erros
cd ../backend && npm run dev # Deve sincronizar BD

# 7. Com Docker
docker-compose logs -f
```

---

## 📞 Ainda não funcionou?

1. **Coletar informações:**
   - Saída completa do erro (copiar/colar tudo)
   - Versão do Node.js: `node --version`
   - Versão do npm: `npm --version`
   - Sistema operacional (Windows/Mac/Linux)
   - Usando Docker? Sim/Não

2. **Abrir uma Issue:**
   - https://github.com/jairobatista28-dev/Controle-Agenda-Jairo/issues
   - Incluir todas as informações acima
   - Adicionar prints/screenshots se relevante

3. **Contatar Suporte:**
   - Email: jairobatista28@gmail.com
   - GitHub: @jairobatista28-dev

---

## 🎓 Dicas Úteis

### Limpar Tudo e Recomeçar
```bash
# Remover containers e volumes (Docker)
docker-compose down -v

# Remover node_modules
cd backend && rm -rf node_modules package-lock.json
cd ../frontend && rm -rf node_modules package-lock.json

# Reinstalar
cd backend && npm install
cd ../frontend && npm install

# Iniciar novamente
docker-compose up -d
# ou
cd backend && npm run dev
cd ../frontend && npm run dev
```

### Verificar Status em Tempo Real
```bash
# Docker
watch docker-compose ps

# ProcessoS
watch "lsof -i:3000 && lsof -i:3001 && lsof -i:5432"
```

### Limpar Dados do Navegador
```javascript
// Console do navegador (F12)
localStorage.clear();
sessionStorage.clear();
// F5 para recarregar
```

---

**Última atualização:** 2026-06-06
