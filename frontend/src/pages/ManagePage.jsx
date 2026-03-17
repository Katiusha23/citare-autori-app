import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  addQuote,
  deleteQuote,
  getAllQuotes,
  updateQuote,
} from "../api/quotesApi";

export default function ManagePage() {
  const [formData, setFormData] = useState({ author: "", quote: "" });
  const [message, setMessage] = useState("");
  const [quotes, setQuotes] = useState([]);
  const [editingQuote, setEditingQuote] = useState(null);

  useEffect(() => {
    fetchQuotes();
  }, []);

  async function fetchQuotes() {
    const data = await getAllQuotes();
    setQuotes(data);
  }

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleEdit(quote) {
    setEditingQuote(quote);
    setFormData({
      author: quote.author,
      quote: quote.quote,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      if (editingQuote) {
        await updateQuote(editingQuote.id, formData);
        setMessage("Citat actualizat!");
      } else {
        await addQuote(formData);
        setMessage("Citat adăugat!");
      }

      setFormData({ author: "", quote: "" });
      setEditingQuote(null);
      fetchQuotes();
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function handleDelete(id) {
    await deleteQuote(id);
    setMessage("Citat șters!");
    fetchQuotes();
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* HEADER */}
      <div className="max-w-4xl mx-auto flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-indigo-600">⚙ Admin</h1>
        <Link
          to="/"
          className="text-sm px-4 py-2 border rounded-lg hover:bg-gray-200"
        >
          ← Înapoi
        </Link>
      </div>

      {/* FORM */}
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-lg font-semibold mb-4">
          {editingQuote ? "Editează citat" : "Adaugă citat"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="author"
            placeholder="Autor"
            value={formData.author}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
          />

          <textarea
            name="quote"
            placeholder="Citat"
            value={formData.quote}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600"
          >
            {editingQuote ? "Salvează" : "Adaugă"}
          </button>
        </form>

        {message && (
          <p className="mt-3 text-sm text-green-600 font-medium">{message}</p>
        )}
      </div>

      {/* LISTA */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
        {quotes.map((q) => (
          <div
            key={q.id}
            className="bg-white p-4 rounded-xl shadow flex flex-col justify-between"
          >
            <p className="italic text-gray-700">"{q.quote}"</p>

            <p className="text-right font-bold mt-2">— {q.author}</p>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => handleEdit(q)}
                className="flex-1 bg-yellow-400 py-1 rounded hover:bg-yellow-500"
              >
                Editează
              </button>

              <button
                onClick={() => handleDelete(q.id)}
                className="flex-1 bg-red-500 text-white py-1 rounded hover:bg-red-600"
              >
                Șterge
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
