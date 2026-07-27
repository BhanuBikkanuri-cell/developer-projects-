import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import io from 'socket.io-client';
import { createServer } from 'http';
import { Server as SocketServer } from 'socket.io';

describe('Collaboration Server', () => {
  let httpServer: any;
  let socketServer: SocketServer;
  let clientSocket: any;
  const PORT = 3001;

  beforeEach((done) => {
    httpServer = createServer();
    socketServer = new SocketServer(httpServer);

    httpServer.listen(PORT, () => {
      clientSocket = io(`http://localhost:${PORT}`, {
        reconnection: false,
        autoConnect: false,
      });
      clientSocket.connect();
      done();
    });
  });

  afterEach(() => {
    socketServer.close();
    httpServer.close();
    clientSocket.disconnect();
  });

  it('should handle user connection', (done) => {
    socketServer.on('connection', (socket) => {
      expect(socket).toBeDefined();
      done();
    });
  });

  it('should handle room joining', (done) => {
    const roomId = 'test-room';

    socketServer.on('connection', (socket) => {
      socket.on('join-room', (room: string) => {
        expect(room).toBe(roomId);
        done();
      });
    });

    clientSocket.on('connect', () => {
      clientSocket.emit('join-room', roomId);
    });
  });

  it('should sync edits across clients', (done) => {
    let client1: any;
    let client2: any;

    const setupClients = () => {
      client1 = io(`http://localhost:${PORT}`);
      client2 = io(`http://localhost:${PORT}`);

      client1.on('connect', () => {
        client1.emit('join-room', 'sync-test');
      });

      client2.on('connect', () => {
        client2.emit('join-room', 'sync-test');
      });

      client2.on('edit', (data) => {
        expect(data.content).toBe('Hello World');
        client1.disconnect();
        client2.disconnect();
        done();
      });

      setTimeout(() => {
        client1.emit('edit', { content: 'Hello World' });
      }, 100);
    };

    setupClients();
  });
});
