import { useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

const App = () => {
  const [url, setUrl] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSummary("");
    setCopied(false);

    if (!url.trim()) {
      setError("Please enter a webpage URL.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/api/summarize`, {
        url: url.trim(),
      });

      setSummary(res.data.summary);
    } catch (err) {
      setError(
        err?.response?.data?.error || "Could not connect to the backend server."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!summary) return;
    await navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white border border-gray-200 rounded-xl shadow-sm p-6 sm:p-8">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            AI Webpage Summarizer
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Paste any article or webpage URL to scrape its content and generate a concise summary.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="url"
            placeholder=""
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={loading}
            required
            className="flex-1 border border-gray-300 focus:border-black rounded-lg px-3.5 py-2.5 text-sm outline-none transition"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-black text-white text-sm font-medium rounded-lg px-5 py-2.5 hover:bg-gray-800 disabled:bg-gray-400 transition cursor-pointer"
          >
            {loading ? "Loading..." : "Summarize"}
          </button>
        </form>

        {loading && (
          <div className="mt-6 flex items-center gap-2.5 text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg p-3.5">
            <span className="inline-block w-2 h-2 rounded-full bg-black animate-pulse" />
            <span>Loading... Scraping and summarizing the webpage.</span>
          </div>
        )}

        {error && (
          <p className="mt-6 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-3.5">
            {error}
          </p>
        )}

        {summary && !loading && (
          <div className="mt-6 border border-gray-200 rounded-xl p-5 bg-gray-50/70">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-semibold">Summary</h2>
              <button
                type="button"
                onClick={handleCopy}
                className="text-xs font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-100 rounded-md px-2.5 py-1 transition cursor-pointer"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
              {summary}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;