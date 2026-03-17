import { useEffect, useState } from "react";
import { getAllQuotes } from "../api/quotesApi";
import QuoteCard from "../components/QuoteCard";
import { Link } from "react-router-dom";
export default function QuotesPage() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAllQuotes()
      .then((data) => setQuotes(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Se încarcă...</p>;
  if (error) return <p>Eroare: {error}</p>;

  return (
    <div>
      <h1>Citate</h1>
      <Link
        to="/manage"
        className="inline-block mb-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Mergi la Admin
      </Link>

      <div className="grid gap-4 mt-4">
        {quotes.map((q) => (
          <QuoteCard key={q.id} quote={q} />
        ))}
      </div>
    </div>
  );
}
