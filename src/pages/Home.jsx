import { useState, useEffect } from "react";
import { auth } from "../firebase/firebase.js";
import { signOut } from "firebase/auth";
import MovieSearch from "../components/MovieSearch";
import MovieList from "../components/MovieList";
import Favorites from "./Favorites";
import { searchMovies, getTrending } from "../services/tmdb.js";
import { getMovieRecommendations } from "../services/ai.js";

const Home = ({ user }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState("home"); // "home" | "favorites"
  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [lastQuery, setLastQuery] = useState("");
  const [section, setSection] = useState("Trending Today");

  useEffect(() => {
    const loadTrending = async () => {
      setLoading(true);
      try {
        const results = await getTrending();
        setMovies(results);
        setSection("Trending Today");
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadTrending();
  }, []);

  const handleSearch = async (query) => {
    setLoading(true);
    setLastQuery(query);
    setAiSuggestions([]);
    try {
      const results = await searchMovies(query);
      setMovies(results);
      setSection(`Results for "${query}"`);

      // AI suggestions in background
      setAiLoading(true);
      const aiText = await getMovieRecommendations(query);
      const titles = aiText.split(",").map((t) => t.trim()).filter(Boolean);
      setAiSuggestions(titles);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setAiLoading(false);
    }
  };

  const handleLogout = () => signOut(auth);

  if (view === "favorites") {
    return <Favorites user={user} onBack={() => setView("home")} />;
  }

  return (
    <div className="home-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-logo">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <rect width="24" height="24" rx="7" fill="#dc2626"/>
            <path d="M8 5l8 7-8 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="logo-text">CineAI</span>
        </div>

        <div className="nav-actions">
          <button className="nav-btn" onClick={() => setView("favorites")}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            Favorites
          </button>
          <div className="user-chip">
            <div className="user-avatar">{user.email[0].toUpperCase()}</div>
            <span className="user-email">{user.email.split("@")[0]}</span>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div className="hero-section">
        <div className="hero-bg">
          <div className="hero-orb orb1" />
          <div className="hero-orb orb2" />
        </div>
        <div className="hero-content">
          <div className="hero-badge">AI-Powered Recommendations</div>
          <h1 className="hero-title">
            Discover Your Next<br />
            <span className="hero-accent">Favorite Film</span>
          </h1>
          <p className="hero-sub">Search any movie and get AI-curated recommendations tailored to your taste.</p>
          <MovieSearch onSearch={handleSearch} loading={loading} />
        </div>
      </div>

      {/* AI Suggestions */}
      {(aiLoading || aiSuggestions.length > 0) && (
        <div className="ai-section">
          <div className="section-label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#a78bfa">
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17 5.8 21.3l2.4-7.4L2 9.4h7.6z"/>
            </svg>
            AI Suggestions for "{lastQuery}"
          </div>
          {aiLoading ? (
            <div className="ai-loading">
              <span className="btn-spinner purple" />
              <span>Generating recommendations...</span>
            </div>
          ) : (
            <div className="suggestions-row">
              {aiSuggestions.map((title, i) => (
                <button
                  key={i}
                  className="suggestion-chip"
                  onClick={() => handleSearch(title)}
                >
                  {title}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Movies Grid */}
      <div className="movies-section">
        <div className="section-header">
          <h2 className="section-title">{section}</h2>
          {movies.length > 0 && (
            <span className="results-count">{movies.length} titles</span>
          )}
        </div>

        {loading ? (
          <div className="loader-wrap">
            <div className="loader" />
            <p>Fetching movies...</p>
          </div>
        ) : (
          <MovieList movies={movies} user={user} />
        )}
      </div>
    </div>
  );
};

export default Home;