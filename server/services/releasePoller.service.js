const { jikan, normalize, saveToDb, dedupe } = require('./jikan.service');
const { pollMinutes } = require('../config/env');

let known = null; // Map(malId -> episodes)

async function check(io) {
  try {
    const json = await jikan('/seasons/now?limit=24&sfw=true', { fresh: true });
    const list = dedupe((json.data || []).map(normalize));
    saveToDb(list);

    if (known) {
      const items = list.filter((a) => !known.has(a.malId) || known.get(a.malId) !== a.episodes);
      if (items.length) {
        console.log(`[poller] ${items.length} release update(s) pushed to clients`);
        io.emit('releases:update', { items });
      }
    }
    known = new Map(list.map((a) => [a.malId, a.episodes]));
  } catch (e) {
    console.warn('[poller] skipped:', e.message);
  }
}

function startReleasePoller(io) {
  check(io);
  setInterval(() => check(io), pollMinutes * 60 * 1000);
  console.log(`[poller] checking for new releases every ${pollMinutes} min`);
}

module.exports = { startReleasePoller };
