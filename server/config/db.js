const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "..", "data", "db.json");

const DEFAULT_DB = {
  users: [],
  reports: [],
  incidents: [],
  notifications: [],
};

function ensureDb() {
  if (!fs.existsSync(DB_PATH)) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_DB, null, 2));
  }
}

function readDb() {
  ensureDb();
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  try {
    return JSON.parse(raw);
  } catch (e) {
    return { ...DEFAULT_DB };
  }
}

function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// Simple collection-style helpers so the rest of the app can pretend
// this is Mongo/Mongoose. Swapping this file for a real Mongoose
// connection later requires no changes to controllers/services.
function collection(name) {
  return {
    all() {
      return readDb()[name];
    },
    find(predicate) {
      return readDb()[name].filter(predicate);
    },
    findOne(predicate) {
      return readDb()[name].find(predicate);
    },
    findById(id) {
      return readDb()[name].find((item) => item.id === id);
    },
    insert(doc) {
      const db = readDb();
      db[name].push(doc);
      writeDb(db);
      return doc;
    },
    updateById(id, updates) {
      const db = readDb();
      const idx = db[name].findIndex((item) => item.id === id);
      if (idx === -1) return null;
      db[name][idx] = { ...db[name][idx], ...updates, updatedAt: new Date().toISOString() };
      writeDb(db);
      return db[name][idx];
    },
    deleteById(id) {
      const db = readDb();
      const before = db[name].length;
      db[name] = db[name].filter((item) => item.id !== id);
      writeDb(db);
      return db[name].length < before;
    },
  };
}

module.exports = { readDb, writeDb, collection, ensureDb };
