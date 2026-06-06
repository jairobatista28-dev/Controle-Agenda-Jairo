# Contributing to Controle-Agenda-Jairo

## 🤝 Como Contribuir

Obrigado por seu interesse em contribuir! Aqui estão as diretrizes:

### 1. Fork e Clone
```bash
git clone https://github.com/seu-usuario/Controle-Agenda-Jairo.git
cd Controle-Agenda-Jairo
```

### 2. Criar Branch
```bash
git checkout -b feature/sua-feature
# ou
git checkout -b fix/seu-bug
```

### 3. Fazer Mudanças
- Siga os padrões de código existentes
- Mantenha TypeScript strict
- Adicione comentários onde necessário

### 4. Commit
```bash
git commit -m "feat: descrição da sua mudança"
```

### 5. Push e Pull Request
```bash
git push origin feature/sua-feature
```

Descreva suas mudanças no Pull Request.

---

## 📝 Padrões de Código

### Commits
```
feat: Adicionar nova feature
fix: Corrigir bug específico
docs: Atualizar documentação
style: Formatar código (sem mudanças lógicas)
refactor: Refatorar código existente
test: Adicionar testes
chore: Atualizações de dependências
```

### TypeScript
- Use tipos explícitos sempre
- Evite `any` quando possível
- Use interfaces para objetos complexos

### Nomes
- Componentes React: `PascalCase` (e.g., `MeetingModal.tsx`)
- Funções/variáveis: `camelCase`
- Constantes: `UPPER_SNAKE_CASE`

---

## ✅ Checklist

- [ ] Código segue os padrões do projeto
- [ ] TypeScript compila sem erros
- [ ] Testei a funcionalidade
- [ ] Atualizei documentação se necessário
- [ ] Sem console.logs desnecessários
