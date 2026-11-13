const { Server } = require('socket.io');
const { verifyToken } = require('../services/token.service');
const registerRoomHandlers = require('./rooms.handler');

/*
 client -> server : anime:join(id)  anime:leave(id)  typing(id)
 server -> client : online  viewers  typing  comment:new  comment:deleted
                    releases:update  trending:update  watchlist:update
*/
function initSockets(httpServer, origin) {
  const io = new Server(httpServer, { cors: { origin } });

  // Guests connect without a token; a valid token attaches the user
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (token) {
      try {
        socket.user = verifyToken(token);
      } catch {}
    }
    next();
  });

  io.on('connection', (socket) => {
    if (socket.user) socket.join(`user:${socket.user.id}`); // private room for watchlist sync
    io.emit('online', io.engine.clientsCount);
    registerRoomHandlers(io, socket);
    socket.on('disconnect', () => io.emit('online', io.engine.clientsCount));
  });

  return io;
}

module.exports = { initSockets };
