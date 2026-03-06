import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("stoxai.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS portfolio (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    symbol TEXT NOT NULL,
    shares REAL NOT NULL,
    avg_price REAL NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  
  CREATE TABLE IF NOT EXISTS watch_list (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    symbol TEXT NOT NULL UNIQUE
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/portfolio", (req, res) => {
    const holdings = db.prepare("SELECT * FROM portfolio").all();
    res.json(holdings);
  });

  app.post("/api/portfolio", (req, res) => {
    const { symbol, shares, avg_price } = req.body;
    const info = db.prepare("INSERT INTO portfolio (symbol, shares, avg_price) VALUES (?, ?, ?)").run(symbol.toUpperCase(), shares, avg_price);
    res.json({ id: info.lastInsertRowid });
  });

  app.delete("/api/portfolio/:id", (req, res) => {
    db.prepare("DELETE FROM portfolio WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Mock Stock Data Service
  app.get("/api/stocks/:symbol", (req, res) => {
    const symbol = req.params.symbol.toUpperCase();
    // Generate some deterministic mock data based on the symbol
    const basePrice = symbol.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const volatility = (basePrice % 10) + 2;
    const currentPrice = basePrice + (Math.random() * volatility - volatility / 2);
    const change = (Math.random() * 4 - 2).toFixed(2);
    
    res.json({
      symbol,
      price: currentPrice.toFixed(2),
      change: change + "%",
      isUp: parseFloat(change) >= 0,
      volume: (basePrice * 1000).toLocaleString(),
      marketCap: (basePrice * 1000000).toLocaleString()
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`StoxAI Server running on http://localhost:${PORT}`);
  });
}

startServer();
