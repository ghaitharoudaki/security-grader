import { useState } from "react";

const gradeColor = (grade) => {
  if (grade === "A+" || grade === "A") return "text-green-500";
  if (grade === "B") return "text-blue-500";
  if (grade === "C") return "text-yellow-500";
  if (grade === "D") return "text-orange-500";
  return "text-red-500";
};

const badgeColor = (present) =>
  present
    ? "bg-green-100 text-green-700 border border-green-300"
    : "bg-red-100 text-red-700 border border-red-300";

export default function App() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    if (!url.trim()) return;
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch("https://security-grader-server.up.railway.app/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center px-4 py-16">
      <h1 className="text-4xl font-bold mb-2 tracking-tight">
        🔐 Security Header Grader
      </h1>
      <p className="text-gray-400 mb-10 text-center">
        Enter any website URL to instantly grade its HTTP security headers.
      </p>

      {/* Input */}
      <div className="flex w-full max-w-xl gap-2">
        <input
          type="text"
          placeholder="e.g. google.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={handleKey}
          className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
        />
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 px-6 py-3 rounded-lg font-semibold transition"
        >
          {loading ? "Checking..." : "Grade it"}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-6 bg-red-900/40 border border-red-500 text-red-300 rounded-lg px-6 py-4 max-w-xl w-full">
          {error}
        </div>
      )}

      {/* Results */}
      {result && (
        <div className="mt-10 w-full max-w-2xl">
          {/* Score card */}
          <div className="bg-gray-800 rounded-2xl p-8 flex flex-col items-center mb-8 border border-gray-700">
            <p className="text-gray-400 text-sm mb-1 uppercase tracking-widest">Overall Grade</p>
            <p className={`text-8xl font-bold ${gradeColor(result.grade)}`}>
              {result.grade}
            </p>
            <p className="text-gray-400 mt-2">
              Score: <span className="text-white font-semibold">{result.score} / 100</span>
            </p>
            <p className="text-gray-500 text-sm mt-1 break-all">{result.url}</p>
          </div>

          {/* Header cards */}
          <div className="flex flex-col gap-4">
            {result.results.map((item, i) => (
              <div
                key={i}
                className="bg-gray-800 border border-gray-700 rounded-xl px-6 py-4"
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="font-semibold text-sm">{item.header}</p>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${badgeColor(item.present)}`}>
                    {item.present ? "Present" : "Missing"}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-2">{item.description}</p>
                {item.value && (
                  <p className="text-xs text-gray-500 font-mono bg-gray-900 rounded px-3 py-2 break-all">
                    {item.value}
                  </p>
                )}
                <p className="text-xs text-gray-500 mt-2">
                  {item.points} / {item.maxPoints} points
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}