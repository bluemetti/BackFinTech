#!/bin/bash

# 🚀 Script de Setup Automático para FrontFinTech
# Execute este script na raiz do seu projeto frontend

echo "🚀 Configurando integração com Backend de Financiamentos..."
echo ""

# Instalar dependências
echo "📦 Instalando axios..."
npm install axios

echo ""
echo "📁 Criando estrutura de pastas..."
mkdir -p src/types
mkdir -p src/services
mkdir -p src/pages/financings

echo ""
echo "✅ Setup concluído!"
echo ""
echo "📋 Próximos passos:"
echo "1. Copie os arquivos de código do FRONTEND_SETUP.md"
echo "2. Cole cada arquivo no local indicado"
echo "3. Configure as rotas no App.tsx"
echo "4. Execute: npm run dev"
echo ""
echo "🔗 URLs para testar:"
echo "   Backend:  http://localhost:3001/financings"
echo "   Frontend: http://localhost:5173/financings"
echo ""
