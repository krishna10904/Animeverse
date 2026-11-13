const mongoose = require('mongoose');
const env = require('./env');

const isDbReady = () => mongoose.connection.readyState === 1;

async function connectDB() {
  try {
    await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 4000 });
    console.log('MongoDB connected');
  } catch (e) {
    console.warn('MongoDB not connected (browsing works; accounts, comments and trending need it):', e.message);
  }
}

module.exports = { connectDB, isDbReady };
