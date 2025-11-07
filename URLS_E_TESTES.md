# 🎯 URLs e Como Testar a API

## 📍 URLs do Backend (COPIE ESTAS!)

### JSON dos Dados:
```
✅ http://localhost:3001/financings
```
👆 **ESTA é a URL que você deve acessar para ver os dados!**

### Outras URLs úteis:
```
📚 http://localhost:3001/api-docs          → Swagger (Interface visual)
❤️  http://localhost:3001/health           → Health check
🏠 http://localhost:3001/                  → Página inicial
🔍 http://localhost:3001/financings/f-001  → Um financiamento específico
```

---

## 🧪 Formas de Testar:

### 1️⃣ No Navegador (Mais Fácil!)
Simplesmente abra: **http://localhost:3001/financings**

Você verá algo assim:
```json
[
  {
    "id": "f-001",
    "customer": "João Silva",
    "amount": 45000,
    "status": "pending",
    "termMonths": 60,
    "createdAt": "2025-11-01T10:00:00.000Z"
  },
  ...
]
```

---

### 2️⃣ No Swagger (Interface Visual Bonita!)
Abra: **http://localhost:3001/api-docs**

Lá você pode:
- ✅ Ver todos os endpoints
- ✅ Testar GET, POST, PUT, DELETE
- ✅ Ver exemplos de requisições
- ✅ Testar diretamente na interface

---

### 3️⃣ No Terminal (cURL)

**Listar todos:**
```bash
curl http://localhost:3001/financings
```

**Com formatação bonita (se tiver jq):**
```bash
curl -s http://localhost:3001/financings | jq '.'
```

**Buscar um específico:**
```bash
curl http://localhost:3001/financings/f-001
```

**Criar novo:**
```bash
curl -X POST http://localhost:3001/financings \
  -H "Content-Type: application/json" \
  -d '{
    "customer": "Teste Frontend",
    "amount": 100000,
    "termMonths": 24,
    "status": "pending"
  }'
```

**Deletar:**
```bash
curl -X DELETE http://localhost:3001/financings/f-001
```

---

### 4️⃣ Arquivo HTML de Teste (Super Visual!)

1. Abra o arquivo: `test-api.html`
2. Você verá uma interface bonita com:
   - Cards coloridos dos financiamentos
   - Botão para criar novos
   - Botão para deletar
   - Tudo funcional!

---

## 🔗 No seu Frontend React

Quando você implementar, vai usar assim:

```typescript
import { financingService } from './services/financingService';

// Em um componente
const financings = await financingService.getAll();
// Retorna o array com os 8 financiamentos
```

A URL interna já está configurada no service:
```typescript
baseURL: 'http://localhost:3001'
```

E você chama: `.get('/financings')` que resulta em:
→ `http://localhost:3001/financings` ✅

---

## ⚠️ Diferença Importante:

| URL | O que mostra |
|-----|--------------|
| `http://localhost:3001/` | ❌ Página inicial (health) |
| `http://localhost:3001/financings` | ✅ JSON dos dados |
| `http://localhost:3001/api-docs` | ✅ Interface Swagger |

---

## 🎯 Quick Test (Cole no terminal):

```bash
# Teste rápido
curl -s http://localhost:3001/financings | jq 'length'
# Deve retornar: 8 (são 8 financiamentos)

# Ver primeiro financiamento
curl -s http://localhost:3001/financings | jq '.[0]'
```

---

## ✅ Checklist:

- [ ] Servidor rodando na porta 3001
- [ ] Acessa `http://localhost:3001/financings` e vê o JSON
- [ ] Acessa `http://localhost:3001/api-docs` e vê o Swagger
- [ ] Abre `test-api.html` e vê a interface bonita
- [ ] Pronto para integrar no frontend!

---

**Agora está vendo os dados corretamente?** 🎉
