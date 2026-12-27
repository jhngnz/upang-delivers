import http from 'node:http';
import { Server } from 'socket.io';
import { app } from './app.js';
import { env } from './config/env.js';
import { connectDatabase } from './config/db.js';

const server = http.createServer(app);

export const io = new Server(server, {
  cors: {
    origin: env.clientOrigin,
  },
});

io.on('connection', (socket) => {
  console.log(`Socket connected: ${socket.id}`);
  socket.on('disconnect', () => {
    console.log(`Socket disconnected: ${socket.id}`);
  });
});

async function bootstrap() {
  if (env.mongodbUri) {
    await connectDatabase();
  } else {
    console.warn('MONGODB_URI not set; starting server without DB connection');
  }

  server.listen(env.port, () => {
    console.log(`Server listening on port ${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
