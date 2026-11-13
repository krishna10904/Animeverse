const path = require('path');
const express = require('express');
const cors = require('cors');
const env = require('./config/env');
const routes = require('./routes');
const { notFound, errorHandler } = require('./middleware/error.middleware');

const app = express();
app.use(cors({ origin: env.clientOrigin }));
app.use(express.json());

app.use('/api', routes);
app.use('/api', notFound);

// Production: serve the built React app
const dist = path.join(__dirname, '..', 'client', 'dist');
app.use(express.static(dist));
app.get('*', (req, res, next) => res.sendFile(path.join(dist, 'index.html'), (err) => err && next()));

app.use(errorHandler);

module.exports = app;
