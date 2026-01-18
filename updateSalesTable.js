const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("database.db");

db.serialize(() => {
  db.run(`ALTER TABLE sales ADD COLUMN product_name TEXT`);
  db.run(`ALTER TABLE sales ADD COLUMN price REAL`);
});

db.close(() => {
  console.log("✅ Table sales mise à jour");
});
