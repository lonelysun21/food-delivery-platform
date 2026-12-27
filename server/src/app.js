import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { logger } from './middleware/logger.js';
import restaurantsRouter from './routes/restaurants.routes.js';
import ordersRouter from './routes/orders.routes.js';
import menuItemsRouter from './routes/menuItems.routes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();

app.use(express.json());
app.use(logger);

app.use('/api/restaurants', restaurantsRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/menu-items', menuItemsRouter);

// раздаём клиент (server/src -> ../../client)
// раздаём клиент (server/src/client)
app.use(express.static(path.join(__dirname, 'client')));

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});

export default app;