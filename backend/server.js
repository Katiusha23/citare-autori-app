const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Deservește imaginile static
app.use("/images", express.static(path.join(__dirname, "images")));
let quotes = [
  {
    id: 1,
    author: "Socrates",
    quote: "The only true wisdom is in knowing you know nothing.",
  },
  {
    id: 2,
    author: "Albert Einstein",
    quote:
      "Life is like riding a bicycle. To keep your balance you must keep moving.",
  },
];
app.get("/api/quotes", (req, res) => {
  res.status(200).json(quotes);
});
// Ruta de test
app.get("/", (req, res) => {
  res.json({
    message: "Printing Quotes API is running...",
    endpoints: {
      quotes: "/api/quotes",
      health: "/api/health",
    },
  });
});

// Ruta health
app.get("/api/health", (req, res) => {
  res.json({ status: "OK" });
});

app.post("/api/quotes", (req, res) => {
  const { author, quote } = req.body;

  if (!author || !quote) {
    return res
      .status(400)
      .json({ message: "Author și quote sunt obligatorii." });
  }

  const newQuote = {
    id: quotes.length > 0 ? quotes[quotes.length - 1].id + 1 : 1,
    author,
    quote,
  };

  quotes.push(newQuote);
  res.status(201).json(newQuote);
});

app.put("/api/quotes/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { author, quote } = req.body || {};

  const index = quotes.findIndex((q) => q.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Citatul nu a fost găsit." });
  }

  if (!author || !quote) {
    return res
      .status(400)
      .json({ message: "Author și quote sunt obligatorii." });
  }

  quotes[index] = { id, author, quote };
  res.status(200).json(quotes[index]);
});

// Pornim serverul pe portul 5001 (NU 5000 la tine!)
const PORT = process.env.PORT || 5001;

app.delete("/api/quotes/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);

  const index = quotes.findIndex((q) => q.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Citatul nu a fost găsit." });
  }

  quotes.splice(index, 1);
  res.status(200).json({ message: "Citatul a fost șters cu succes." });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Serving static images from: ${path.join(__dirname, "images")}`);
});
