import express from 'express';
import itemRoutes from './routes/index.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { toNodeHandler } from "better-auth/node";
import { auth } from './lib/auth.js';
import cors from 'cors'

const app = express();

app.use(cors(
  {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
  }
));

app.all('/api/auth/{*splat}', toNodeHandler(auth));

app.use(express.json());

app.use('/api/users', itemRoutes);

app.get('/health', (req, res) => {
  console.log("/health");
  
  res.status(200).send('OK');
});

// Global error handler (should be after routes)
app.use(errorHandler);

export default app;