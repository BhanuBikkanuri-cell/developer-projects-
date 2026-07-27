import express from 'express';
import { createServer } from 'http';
import { Server as SocketServer } from 'socket.io';
import redis from 'redis';
import { setupWebsocketServer } from 'y-websocket';
import { PG } from 'pg';

const app = express();
const httpServer = createServer(app);
const io = new SocketServer(httpServer, {
  cors: { origin: '*' },
});

const redisClient = redis.createClient({ host: 'redis', port: 6379 });
const pgPool = new PG.Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://user:password@localhost/collab',
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Setup Yjs WebSocket provider
setupWebsocketServer({
  host: '0.0.0.0',
  port: 1234,
  persistence: {
    provider: {
      bindState: async (docName: string, ydoc: any) => {
        const data = await redisClient.get(`doc:${docName}`);
        if (data) {
          const buf = Buffer.from(data, 'base64');
          Y.applyUpdate(ydoc, new Uint8Array(buf));
        }
      },
      writeState: async (docName: string, ydoc: any) => {
        const buf = Y.encodeStateAsUpdate(ydoc);
        await redisClient.set(`doc:${docName}`, Buffer.from(buf).toString('base64'));
      },
    },
  },
});

// Socket.io event handlers
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on('join-room', (roomId: string) => {
    socket.join(roomId);
    io.to(roomId).emit('user-joined', { userId: socket.id });
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`🚀 Collaboration server running on port ${PORT}`);
});
