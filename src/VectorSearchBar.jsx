import React, { useState } from "react";

export default function VectorSearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Helper function to strip HTML tags
  function stripHtml(html) {
    if (!html) return "";
    return html.replace(/<[^>]*>/g, "").substring(0, 120);
  }

  async function handleSearch(e) {
    e.preventDefault();
    setError("");
    setResults([]);

    if (!query.trim()) return;

    try {
      setLoading(true);
      console.log(`http://localhost:8080/search?q=${encodeURIComponent(query)}`);
      const res = await fetch(
        `http://localhost:8080/search?q=${encodeURIComponent(query)}`
      );
      if (!res.ok) throw new Error("Backend error");

      const data = await res.json();
      console.log(data);
      setResults(data || []);
    } catch (err) {
      console.error(err);
      setError("Could not fetch results. Is your backend running?");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        maxWidth: 600,
        margin: "40px auto",
        fontFamily: "Arial",
        backgroundColor: "purple",
        padding: 20,
        borderRadius: 12,
        color: "white",
      }}
    >
      <h2>What are you looking for?</h2>

      <form onSubmit={handleSearch} style={{ display: "flex", gap: 10 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          style={{
            flex: 1,
            padding: 10,
            borderRadius: 6,
            border: "none",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 14px",
            borderRadius: 6,
            border: "none",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </form>

      {loading && <p>Searching...</p>}
      {error && <p style={{ color: "#ffb3b3" }}>{error}</p>}

      <ul style={{ marginTop: 20, listStyle: "none", padding: 0 }}>
        {results.length === 0 ? (
          <li style={{ padding: 20, textAlign: "center", color: "#aaa" }}>
            No results found
          </li>
        ) : (
          results.map((r) => (
            <li
              key={r.id}
              style={{
                padding: 12,
                marginBottom: 10,
                borderRadius: 6,
                backgroundColor: "rgba(255,255,255,0.1)",
                borderLeft: `4px solid #ffd700`,
              }}
            >
              {r.text && (
                <div style={{ fontWeight: "bold", marginBottom: 8, fontSize: 16, color: "#fff" }}>
                  {r.text.substring(0, 60)}...
                </div>
              )}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
