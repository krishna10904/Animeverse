const http = require('http');
const env = require('./config/env');
const { connectDB } = require('./config/db');
const app = require('./app');
const { initSockets } = require('./sockets');
const { startReleasePoller } = require('./services/releasePoller.service');

const server = http.createServer(app);
const io = initSockets(server, env.clientOrigin);
app.set('io', io); // controllers use req.app.get('io') to broadcast

connectDB();

server.listen(env.port, () => {
  console.log(`API + realtime server on http://localhost:${env.port}`);
  startReleasePoller(io);
});
