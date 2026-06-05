import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import sequelize from './config/database';
import { User, Meeting, Goal } from './models';
import { errorHandler } from './middleware/errorHandler';

// Importar rotas
import authRoutes from './routes/auth';
import meetingRoutes from './routes/meetings';
import dashboardRoutes from './routes/dashboard';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rotas
app.use('/api/auth', authRoutes);
app.use('/api/meetings', meetingRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Rota de health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handler
app.use(errorHandler);

// Sincronizar banco de dados
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('✓ Conectado ao banco de dados');

    await sequelize.sync({ alter: true });
    console.log('✓ Modelos sincronizados');

    app.listen(PORT, () => {
      console.log(`✓ Servidor rodando na porta ${PORT}`);
      console.log(`  http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('✗ Erro ao iniciar servidor:', error);
    process.exit(1);
  }
};

startServer();
