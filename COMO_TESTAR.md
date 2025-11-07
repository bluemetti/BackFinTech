# 🧪 Como Testar a API

## ✅ URLs que FUNCIONAM (copie e cole no navegador):

### 1️⃣ Página de Teste Visual (RECOMENDADO)
```
http://localhost:3001/test
```
👆 **USE ESTA!** Mostra os 8 financiamentos em uma tabela bonita

### 2️⃣ JSON Bruto
```
http://localhost:3001/financings
```
Retorna o JSON com os dados

### 3️⃣ Swagger (Interface Interativa)
```
http://localhost:3001/api-docs
```
Interface visual para testar todos os endpoints

### 4️⃣ Health Check
```
http://localhost:3001/health
```
Verifica se o servidor está rodando

---

## ❌ NÃO FUNCIONA:

- ❌ Abrir `debug.html` ou `test-api.html` diretamente do explorador de arquivos
- ❌ URLs do tipo `file:///...`

**Por quê?** Navegadores bloqueiam requisições HTTP de arquivos locais (`file://`) por segurança.

---

## 🎯 Para usar no seu Frontend:

Quando você for integrar com seu React/Vue/Angular, use:

```typescript
const response = await fetch('http://localhost:3001/financings');
const data = await response.json();
// data terá os 8 financiamentos
```

---

## 🔧 Se o servidor não estiver rodando:

```bash
cd /workspaces/BackFinTech
npm run dev
```

Deve aparecer:
```
📦 Using MOCK database
🚀 Server running on port 3001
🚀 Mock Mode: ON
```

---

## 📊 Dados Disponíveis:

A API retorna 8 financiamentos mock:

1. João Silva - R$ 45.000 (pending)
2. Maria Souza - R$ 120.000 (approved)
3. Carlos Pereira - R$ 30.000 (signed)
4. Ana Costa - R$ 85.000 (approved)
5. Pedro Santos - R$ 15.000 (rejected)
6. Juliana Oliveira - R$ 200.000 (signed)
7. Roberto Lima - R$ 67.000 (pending)
8. Fernanda Alves - R$ 95.000 (approved)

---

## ✅ Checklist:

- [ ] Servidor rodando na porta 3001
- [ ] Acessa `http://localhost:3001/test` e vê a tabela
- [ ] Vê os 8 financiamentos listados
- [ ] Pronto para integrar no frontend!

---

**Sempre use URLs `http://localhost:3001/...`, nunca arquivos locais!** 🚀
