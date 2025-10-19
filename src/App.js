import React, { useState, useEffect } from "react";
import { Copy, RefreshCcw, Twitter, Moon, Sun } from "lucide-react";

function App() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(true);
  const [fade, setFade] = useState(false);
  const [cardColor, setCardColor] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  const colors = [
    "bg-white",
    "bg-gray-50",
    "bg-slate-50",
    "bg-indigo-50",
    "bg-sky-50",
  ];

  // Fetch random quote (Quotable API)
  const fetchQuote = async () => {
    setLoading(true);
    setFade(false);
    setCardColor((prev) => (prev + 1) % colors.length);
    try {
      const response = await fetch("https://api.quotable.io/random", {
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Network error");
      const data = await response.json();
      setQuote(data.content);
      setAuthor(data.author);
    } catch (error) {
      console.error("Fetch error:", error);
      setQuote("Oops! Failed to fetch a quote. Try again.");
      setAuthor("");
    } finally {
      setTimeout(() => {
        setLoading(false);
        setFade(true);
      }, 300);
    }
  };

  // Run once and refresh every 30 seconds
  useEffect(() => {
    fetchQuote();
    const interval = setInterval(fetchQuote, 30000);
    return () => clearInterval(interval);
  }, []);

  const copyQuote = () => {
    navigator.clipboard.writeText(`"${quote}" — ${author}`);
    alert("Quote copied to clipboard! ✨");
  };

  const shareOnTwitter = () => {
    const tweet = encodeURIComponent(`"${quote}" — ${author}`);
    window.open(`https://twitter.com/intent/tweet?text=${tweet}`, "_blank");
  };

  return (
    <div
      className={`flex flex-col items-center justify-center min-h-screen ${
        darkMode ? "bg-slate-900 text-gray-100" : "bg-blue-100 text-gray-800"
      } p-4 transition-colors duration-500 relative`}
    >
      {/* Dark/Light Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="absolute top-6 right-6 bg-gray-200 dark:bg-gray-700 p-2 rounded-full shadow hover:scale-105 transition"
        title="Toggle light/dark mode"
      >
        {darkMode ? (
          <Sun size={18} className="text-yellow-400" />
        ) : (
          <Moon size={18} className="text-gray-700" />
        )}
      </button>

      {/* Quote Card */}
      <div
        className={`${colors[cardColor]} rounded-3xl shadow-xl p-8 max-w-lg w-full text-center border border-gray-200 transition-all duration-700 transform hover:scale-[1.02]`}
      >
        {loading ? (
          // Skeleton loader
          <div className="animate-pulse space-y-4">
            <div className="h-6 bg-gray-200 rounded w-3/4 mx-auto"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
            <div className="flex gap-3 justify-center mt-8">
              <div className="h-8 w-24 bg-gray-200 rounded"></div>
              <div className="h-8 w-24 bg-gray-200 rounded"></div>
              <div className="h-8 w-24 bg-gray-200 rounded"></div>
            </div>
          </div>
        ) : (
          <div
            className={`transition-opacity duration-700 ${
              fade ? "opacity-100" : "opacity-0"
            }`}
          >
            <p className="text-2xl font-medium mb-4 text-gray-800 dark:text-gray-100 leading-snug">
              “{quote}”
            </p>
            <h3 className="text-gray-500 text-sm mb-6">— {author}</h3>

            <div className="flex gap-3 justify-center flex-wrap">
              <button
                onClick={fetchQuote}
                className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition"
              >
                <RefreshCcw size={18} /> New Quote
              </button>

              <button
                onClick={copyQuote}
                className="flex items-center gap-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 transition"
              >
                <Copy size={18} /> Copy
              </button>

              <button
                onClick={shareOnTwitter}
                className="flex items-center gap-2 bg-sky-500 text-white px-4 py-2 rounded-md hover:bg-sky-600 transition"
              >
                <Twitter size={18} /> Tweet
              </button>
            </div>
          </div>
        )}
      </div>

      <footer className="mt-6 text-gray-400 text-sm">
        Built with 💜 by Amirah Abdulsalam
      </footer>
    </div>
  );
}

export default App;
