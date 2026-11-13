// Per-anime rooms: "N watching now" + typing indicator
const roomOf = (malId) => `anime:${malId}`;

module.exports = function registerRoomHandlers(io, socket) {
  const viewers = (malId) => io.sockets.adapter.rooms.get(roomOf(malId))?.size || 0;
  const sendViewers = (malId) => io.to(roomOf(malId)).emit('viewers', { malId, count: viewers(malId) });

  socket.on('anime:join', (malId) => {
    malId = Number(malId);
    if (!malId) return;
    socket.join(roomOf(malId));
    sendViewers(malId);
  });

  socket.on('anime:leave', (malId) => {
    malId = Number(malId);
    if (!malId) return;
    socket.leave(roomOf(malId));
    sendViewers(malId);
  });

  socket.on('typing', (malId) => {
    malId = Number(malId);
    if (!malId) return;
    socket.to(roomOf(malId)).emit('typing', { malId, username: socket.user?.username || 'Someone' });
  });

  socket.on('disconnecting', () => {
    socket.data.rooms = [...socket.rooms].filter((r) => r.startsWith('anime:'));
  });

  socket.on('disconnect', () => {
    (socket.data.rooms || []).forEach((r) => sendViewers(Number(r.split(':')[1])));
  });
};
