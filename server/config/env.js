// One place for every setting. Nothing else reads process.env directly.
require('dotenv').config();

module.exports = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/animeverse',
  jwtSecret: process.env.JWT_SECRET || 'dev-secret-change-me',
  pollMinutes: Number(process.env.POLL_MINUTES) || 5,
  clientOrigin: process.env.CLIENT_ORIGIN || '*',
  isProd: process.env.NODE_ENV === 'production',
};
