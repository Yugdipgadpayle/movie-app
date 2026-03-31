import { db } from "../firebase/firebase.js";
import { collection, addDoc } from "firebase/firestore";
import { useState } from "react";

const MovieCard = ({ movie, user }) => {
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleFavorite = async () => {
    if (!user) {
      alert("Please login first");
      return;
    }
    setLoading(true);
    try {
      await addDoc(collection(db, "favorites"), {
        title: movie.title,
        rating: movie.vote_average,
        poster: movie.poster_path,
        overview: movie.overview,
        year: movie.release_date?.split("-")[0] || "N/A",
        userId: user.uid,
      });
      setSaved(true);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const rating = movie.vote_average?.toFixed(1);
  const year = movie.release_date?.split("-")[0] || "N/A";

  return (
    <div className="movie-card">
      <div className="movie-poster-wrap">
        {movie.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="movie-poster"
          />
        ) : (
          <div className="no-poster">
            <span>🎬</span>
            <p>No Image</p>
          </div>
        )}
        <div className="movie-overlay">
          <p className="movie-overview">{movie.overview?.slice(0, 120)}...</p>
        </div>
        <div className="movie-badge">{year}</div>
      </div>

      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="movie-meta">
          <span className="movie-rating">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            {rating}
          </span>
        </div>
        <button
          className={`fav-btn ${saved ? "saved" : ""}`}
          onClick={handleFavorite}
          disabled={loading || saved}
        >
          {loading ? (
            <span className="btn-spinner" />
          ) : saved ? (
            <>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
              Saved
            </>
          ) : (
            <>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              Favorite
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default MovieCard;