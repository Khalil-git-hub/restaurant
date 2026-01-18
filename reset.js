// reset.js
const sqlite3 = require("sqlite3").verbose();

// Ouvre ou crée la base
const db = new sqlite3.Database("database.db");

db.serialize(() => {
  console.log("🔹 Réinitialisation de la base de données...");

  // Supprimer les tables si elles existent
  db.run("DROP TABLE IF EXISTS sales");
  db.run("DROP TABLE IF EXISTS products");

  // Recréer la table products
  db.run(`
    CREATE TABLE products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      price REAL,
      stock REAL
    )
  `);

  // Recréer la table sales
  db.run(`
    CREATE TABLE sales (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_name TEXT,
      quantity REAL,
      price REAL,
      total REAL,
      date TEXT
    )
  `);

  console.log("✅ Base réinitialisée avec succès !");
}); // <-- FERMETURE du serialize

// Fermer la DB après exécution
db.close((err) => {
  if (err) return console.error(err.message);
  console.log("🔹 Connexion SQLite fermée.");
});
