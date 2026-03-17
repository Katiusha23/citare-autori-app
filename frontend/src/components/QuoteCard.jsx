export default function QuoteCard({ quote }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 border">
      <p className="italic text-gray-700">"{quote.quote}"</p>
      <p className="text-right font-bold mt-2">— {quote.author}</p>
    </div>
  );
}
