const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");

const app = express();
const db = new sqlite3.Database("database.db");

app.use(bodyParser.json());
app.use(express.static("public"));

/* ===== DATABASE ===== */
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      price REAL,
      stock REAL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS sales (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_name TEXT,
      quantity REAL,
      price REAL,
      total REAL,
      date TEXT
    )
  `);
});

/* ===== PRODUITS ===== */
// Liste produits
app.get("/products", (req, res) => {
  db.all("SELECT * FROM products", (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});

// Ajouter produit
app.post("/products", (req, res) => {
  const { name, price, stock } = req.body;
  if (!name || price == null || stock == null) {
    return res.status(400).send("Champs manquants");
  }

  db.run(
    "INSERT INTO products (name, price, stock) VALUES (?, ?, ?)",
    [name, price, stock],
    function (err) {
      if (err) return res.status(500).send(err.message);
      res.sendStatus(200);
    }
  );
});

/* ===== VENTES ===== */
app.post("/sell", (req, res) => {
  const { id, quantity } = req.body;
  const date = new Date().toISOString().split("T")[0];

  db.get("SELECT * FROM products WHERE id = ?", [id], (err, product) => {
    if (err) return res.status(500).send(err.message);
    if (!product) return res.status(404).send("Produit non trouvé");
    if (product.stock < quantity) return res.status(400).send("Stock insuffisant");

    const total = product.price * quantity;

    // Insérer la vente
    db.run(
      "INSERT INTO sales (product_name, quantity, price, total, date) VALUES (?, ?, ?, ?, ?)",
      [product.name, quantity, product.price, total, date],
      function (err) {
        if (err) return res.status(500).send(err.message);

        // Mettre à jour le stock
        db.run(
          "UPDATE products SET stock = stock - ? WHERE id = ?",
          [quantity, id],
          function (err) {
            if (err) return res.status(500).send(err.message);
            res.sendStatus(200);
          }
        );
      }
    );
  });
});

/* ===== ADMIN ===== */
// Recettes par jour
app.get("/admin/revenues", (req, res) => {
  db.all(
    `
    SELECT date, SUM(total) as total
    FROM sales
    GROUP BY date
    ORDER BY date DESC
  `,
    (err, rows) => {
      if (err) return res.status(500).send(err.message);
      res.json(rows);
    }
  );
});

// Détails par date
app.get("/admin/revenues/:date", (req, res) => {
  db.all(
    "SELECT * FROM sales WHERE date = ?",
    [req.params.date],
    (err, rows) => {
      if (err) return res.status(500).send(err.message);
      res.json(rows);
    }
  );
});

/* ===== LANCEMENT SERVEUR ===== */
app.listen(3000, () => {
  console.log("Serveur lancé sur http://localhost:3000");
});
