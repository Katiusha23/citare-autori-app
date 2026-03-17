const Joi = require("joi");
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const JSON_SERVER_URL = "http://localhost:3000/quotes";
const quoteSchema = Joi.object({
  author: Joi.string().min(2).required(),
  quote: Joi.string().min(5).required(),
});
const validateId = (req, res, next) => {
  if (isNaN(req.params.id)) {
    return res.status(400).json({ error: "Invalid ID format" });
  }
  next();
};

// Extragem citatele
app.get("/api/quotes", async (req, res) => {
  try {
    const response = await fetch(JSON_SERVER_URL);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Eroare la preluarea citatelor:", error);
    res.status(500).json({ error: "Nu s-au putut prelua citatele" });
  }
});

// Adauga un nou citat
app.post("/api/quotes", async (req, res) => {
  const { error } = quoteSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  try {
    const response = await fetch(JSON_SERVER_URL);
    const quotes = await response.json();

    // generam un ID numeric (urmatorul numar disponibil)
    const newId =
      quotes.length > 0 ? Math.max(...quotes.map((q) => Number(q.id))) + 1 : 1;

    const newQuote = { id: newId.toString(), ...req.body }; // convertim ID-ul in sir

    // trimite la json-server
    const postResponse = await fetch(JSON_SERVER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newQuote),
    });

    const data = await postResponse.json();
    res.status(postResponse.status).json(data);
  } catch (error) {
    console.error("Error adding quote:", error);
    res.status(500).json({ error: "Failed to add quote" });
  }
});

// Actualizam un citat
app.put("/api/quotes/:id", validateId, async (req, res) => {
  const { error } = quoteSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  try {
    const quoteId = req.params.id;

    // construim obiectul actualizat, asigurandu-ne ca `id` e prima cheie
    const updatedQuote = { id: quoteId, ...req.body };

    const response = await fetch(`${JSON_SERVER_URL}/${quoteId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedQuote),
    });

    const data = await response.json();

    // cream un nou obiect cu `id` ca prima cheie
    const reorderedData = {
      id: data.id,
      author: data.author,
      quote: data.quote,
    };

    res.status(response.status).json(reorderedData);
  } catch (error) {
    console.error("Error updating quote:", error);
    res.status(500).json({ error: "Failed to update quote" });
  }
});

// Stergem un citat
app.delete("/api/quotes/:id", validateId, async (req, res) => {
  try {
    const response = await fetch(`${JSON_SERVER_URL}/${req.params.id}`, {
      method: "DELETE",
    });

    if (response.ok) {
      res.status(200).json({ message: "Quote deleted" });
    } else {
      res.status(response.status).json({ error: "Failed to delete quote" });
    }
  } catch (error) {
    console.error("Error deleting quote:", error);
    res.status(500).json({ error: "Failed to delete quote" });
  }
});

// Pornim serverul
const port = 5001;
app.listen(port, () =>
  console.log(`Server running on http://localhost:${port}`),
);

// Verificam repornirea automata a serverului
console.log("Server restarted!");
