
const { Server } = require('socket.io');
const { verifyToken } = require('../services/token.service');
const registerRoomHandlers = require('./rooms.handler');

const roomOf = (malId) => `anime:${malId}`;

/*
  Client -> Server:
  anime:join, anime:leave, typing

  Server -> Client:
  online, viewers, typing, comment:new, comment:deleted,
  releases:update, trending:update, watchlist:update
*/

function initSockets(httpServer, origin) {
  const io = new Server(httpServer, {
    cors: {
      origin: origin || '*'
    }
  });

  // Guests can connect without authentication.
  // Authenticated users get their user-specific room.
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;

    if (token) {
      try {
        socket.user = verifyToken(token);
      } catch (error) {
        console.warn('Socket authentication failed:', error.message);
      }
    }

    next();
  });

  const viewers = (malId) =>
    io.sockets.adapter.rooms.get(roomOf(malId))?.size || 0;

  const sendViewers = (malId) => {
    io.to(roomOf(malId)).emit('viewers', {
      malId,
      count: viewers(malId)
    });
  };

  io.on('connection', (socket) => {
    if (socket.user) {
      socket.join(`user:${socket.user.id}`);
    }

    io.emit('online', io.engine.clientsCount);

    // Register existing comment and room-related handlers.
    registerRoomHandlers(io, socket);

    // Join anime room.
    socket.on('anime:join', (malId) => {
      malId = Number(malId);

      if (!Number.isInteger(malId) || malId <= 0) return;

      socket.join(roomOf(malId));
      sendViewers(malId);
    });

    // Leave anime room.
    socket.on('anime:leave', (malId) => {
      malId = Number(malId);

      if (!Number.isInteger(malId) || malId <= 0) return;

      socket.leave(roomOf(malId));
      sendViewers(malId);
    });

    // Typing indicator.
    socket.on('typing', (malId) => {
      malId = Number(malId);

      if (!Number.isInteger(malId) || malId <= 0) return;

      socket.to(roomOf(malId)).emit('typing', {
        malId,
        username: socket.user?.username || 'Someone'
      });
    });

    // Save anime rooms before disconnect.
    socket.on('disconnecting', () => {
      socket.data.animeRooms = [...socket.rooms].filter((room) =>
        room.startsWith('anime:')
      );
    });

    socket.on('disconnect', () => {
      io.emit('online', io.engine.clientsCount);

      (socket.data.animeRooms || []).forEach((room) => {
        const malId = Number(room.split(':')[1]);
        sendViewers(malId);
      });
    });
  });

  return io;
}

module.exports = { initSockets };
