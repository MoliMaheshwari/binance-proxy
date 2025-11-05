import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

// Health check
app.get("/", (req, res) => {
  res.send("✅ Binance Proxy Running");
});

// Order book endpoint
app.get("/api/book", async (req, res) => {
  try {
    const response = await fetch("https://api.binance.com/api/v3/depth?symbol=BTCUSDT&limit=100");
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Error fetching book:", err);
    res.status(500).json({ error: "Failed to fetch orderbook" });
  }
});

// Recent trades endpoint
app.get("/api/trades", async (req, res) => {
  try {
    const response = await fetch("https://api.binance.com/api/v3/trades?symbol=BTCUSDT&limit=50");
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Error fetching trades:", err);
    res.status(500).json({ error: "Failed to fetch trades" });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`✅ Proxy running on port ${PORT}`));
