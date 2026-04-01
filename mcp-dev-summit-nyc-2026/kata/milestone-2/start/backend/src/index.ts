import express from 'express';
import cors from 'cors';

const app = express();
const port = parseInt(process.env.PORT || '3001');
const useMemoryStore = process.env.USE_MEMORY_STORE === 'true';

// Middleware
app.use(cors());
app.use(express.json());

// Routes - use memory store when Postgres is not available
const loadRoutes = async () => {
  if (useMemoryStore) {
    console.log('Using in-memory store (no database)');
    const { default: ticketsMemoryRouter } = await import('./routes/tickets-memory');
    app.use('/api/tickets', ticketsMemoryRouter);
  } else {
    const { default: ticketsRouter } = await import('./routes/tickets');
    app.use('/api/tickets', ticketsRouter);
  }
};

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
loadRoutes().then(() => {
  app.listen(port, '0.0.0.0', () => {
    console.log(`Backend server running on http://localhost:${port}`);
  });
});
