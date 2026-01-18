const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("database.db");

const fakeSales = [
  // Lundi
  { name: "Poulet", q: 1, price: 5000, date: "2026-01-13" },
  { name: "Poulet", q: 0.5, price: 5000, date: "2026-01-13" },
  { name: "Riz", q: 1, price: 1500, date: "2026-01-13" },

  // Mardi
  { name: "Poulet", q: 1, price: 5000, date: "2026-01-14" },
  { name: "Boisson", q: 1, price: 1000, date: "2026-01-14" },
  { name: "Boisson", q: 1, price: 1000, date: "2026-01-14" },

  // Mercredi
  { name: "Poulet", q: 0.5, price: 5000, date: "2026-01-15" },
  { name: "Riz", q: 1, price: 1500, date: "2026-01-15" },
  { name: "Boisson", q: 1, price: 1000, date: "2026-01-15" },

  // Jeudi
  { name: "Poulet", q: 1, price: 5000, date: "2026-01-16" },
  { name: "Poulet", q: 0.5, price: 5000, date: "2026-01-16" },

  // Vendredi
  { name: "Poulet", q: 1, price: 5000, date: "2026-01-17" },
  { name: "Riz", q: 1, price: 1500, date: "2026-01-17" },
  { name: "Boisson", q: 1, price: 1000, date: "2026-01-17" },

  // Samedi
  { name: "Poulet", q: 1, price: 5000, date: "2026-01-18" },
  { name: "Poulet", q: 0.5, price: 5000, date: "2026-01-18" },
  { name: "Boisson", q: 1, price: 1000, date: "2026-01-18" },

  // Dimanche
  { name: "Poulet", q: 1, price: 5000, date: "2026-01-19" },
  { name: "Riz", q: 1, price: 1500, date: "2026-01-19" }
];

db.serialize(() => {
  fakeSales.forEach(s => {
    const total = s.q * s.price;
    db.run(
      `INSERT INTO sales (product_name, quantity, price, total, date)
       VALUES (?, ?, ?, ?, ?)`,
      [s.name, s.q, s.price, total, s.date]
    );
  });
});

db.close(() => {
  console.log("✅ Ventes fictives insérées avec succès");
});
