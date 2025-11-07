#!/bin/bash

echo "🧪 Testando o BackFinTech API..."
echo ""

# Aguarda o servidor estar pronto
sleep 2

# Testa Health Check
echo "📋 1. Health Check:"
curl -s http://localhost:3001/health | python3 -m json.tool
echo ""

# Testa endpoint raiz
echo "📋 2. Root endpoint:"
curl -s http://localhost:3001/ | python3 -m json.tool
echo ""

# Testa API Docs
echo "📋 3. API Docs disponível em:"
echo "   http://localhost:3001/api-docs"
echo ""

echo "✅ Testes básicos concluídos!"
echo ""
echo "Para testar endpoints protegidos, você precisa de um token JWT."
echo "Exemplo de teste manual:"
echo ""
echo "# Listar financiamentos (requer token)"
echo 'curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3001/financings'
echo ""
