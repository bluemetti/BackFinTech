import './env'; // Load .env FIRST
import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger';
import config from './config';

// Routes
import financingRoutes from './routes/financing.routes';
import productRoutes from './routes/product.routes';
import saleRoutes from './routes/sale.routes';
import healthRoutes from './routes/health.routes';

// Error handler
import { errorHandler } from './middleware/errorHandler';

const app: Application = express();

// Middleware
app.use(cors({
  origin: config.corsOrigin === '*' ? '*' : config.corsOrigin,
  credentials: config.corsOrigin !== '*'
}));

app.use(morgan(config.nodeEnv === 'development' ? 'dev' : 'combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/health', healthRoutes);
app.use('/financings', financingRoutes);
app.use('/products', productRoutes);
app.use('/sales', saleRoutes);

// Root endpoint
app.get('/', (_req: Request, res: Response) => {
  res.json({
    message: '🏦 Backend de Financiamento e Produtos - Backoffice',
    version: '1.0.0',
    docs: '/api-docs',
    endpoints: {
      health: '/health',
      financings: '/financings',
      products: '/products',
      sales: '/sales'
    }
  });
});

// Página de teste
app.get('/test', (_req: Request, res: Response) => {
  res.send(`
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>Teste API - Financiamentos e Produtos</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; padding: 20px; background: #f5f5f5; }
        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        h1 { color: #2c3e50; margin-bottom: 20px; }
        .info { background: #e3f2fd; padding: 15px; border-radius: 5px; margin-bottom: 20px; border-left: 4px solid #2196F3; }
        .success { background: #c8e6c9; padding: 15px; border-radius: 5px; margin: 10px 0; border-left: 4px solid #4CAF50; }
        .error { background: #ffcdd2; padding: 15px; border-radius: 5px; margin: 10px 0; border-left: 4px solid #f44336; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
        th { background: #2196F3; color: white; }
        tr:hover { background: #f5f5f5; }
        button { background: #2196F3; color: white; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer; margin: 5px; }
        button:hover { background: #1976D2; }
        #loading { text-align: center; padding: 20px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🏦 Teste da API de Financiamentos</h1>
        
        <div class="info">
            <strong>📡 Endpoint:</strong> /financings<br>
            <strong>🔍 Status:</strong> <span id="status">✅ Conectado</span>
        </div>

        <button onclick="carregarDados()">🔄 Recarregar</button>

        <div id="loading">Carregando dados...</div>
        <div id="resultado"></div>
    </div>

    <script>
        async function carregarDados() {
            const loading = document.getElementById('loading');
            const resultado = document.getElementById('resultado');
            
            loading.style.display = 'block';
            resultado.innerHTML = '';
            
            try {
                const response = await fetch('/financings');
                const data = await response.json();
                
                loading.style.display = 'none';
                
                resultado.innerHTML = \`
                    <div class="success">
                        ✅ Carregados \${data.length} financiamentos com sucesso!
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Cliente</th>
                                <th>Valor</th>
                                <th>Prazo</th>
                                <th>Status</th>
                                <th>Data</th>
                            </tr>
                        </thead>
                        <tbody>
                            \${data.map(f => \`
                                <tr>
                                    <td>\${f.id}</td>
                                    <td>\${f.customer}</td>
                                    <td>R$ \${f.amount.toLocaleString('pt-BR')}</td>
                                    <td>\${f.termMonths} meses</td>
                                    <td>\${f.status}</td>
                                    <td>\${new Date(f.createdAt).toLocaleDateString('pt-BR')}</td>
                                </tr>
                            \`).join('')}
                        </tbody>
                    </table>
                \`;
            } catch (error) {
                loading.style.display = 'none';
                resultado.innerHTML = \`
                    <div class="error">
                        ❌ Erro: \${error.message}
                    </div>
                \`;
            }
        }

        window.onload = carregarDados;
    </script>
</body>
</html>
  `);
});

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Cannot ${req.method} ${req.path}`
  });
});

// Error Handler
app.use(errorHandler);

export default app;
