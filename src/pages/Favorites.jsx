import { useState, useEffect } from "react";
import { db } from "../firebase/firebase.js";
import { collection, getDocs, deleteDoc, doc, query, where } from "firebase/firestore";

const Favorites = ({ user, onBack }) => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "favorites", id));
      setFavorites(favorites.filter((movie) => movie.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const fetchFavorites = async () => {
      if (!user) return;
      setLoading(true);
      const q = query(collection(db, "favorites"), where("userId", "==", user.uid));
      const querySnapshot = await getDocs(q);
      const favMovies = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setFavorites(favMovies);
      setLoading(false);
    };
    fetchFavorites();
  }, [user]);

  return (
    <div className="favorites-page">
      <div className="favorites-header">
        <button className="back-btn" onClick={onBack}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m15 18-6-6 6-6"/>
          </svg>
          Back
        </button>
        <h2 className="favorites-title">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#ef4444">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          My Favorites
          <span className="fav-count">{favorites.length}</span>
        </h2>
      </div>

      {loading ? (
        <div className="loader-wrap">
          <div className="loader" />
          <p>Loading your collection...</p>
        </div>
      ) : favorites.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🎬</div>
          <h3>No favorites yet</h3>
          <p>Start exploring and save movies you love.</p>
          <button className="search-btn" onClick={onBack}>Browse Movies</button>
        </div>
      ) : (
        <div className="favorites-grid">
          {favorites.map((movie) => (
            <div key={movie.id} className="fav-card">
              <div className="fav-poster-wrap">
                {movie.poster ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster}`}
                    alt={movie.title}
                    className="fav-poster"
                  />
                ) : (
                  <div className="no-poster">🎬</div>
                )}
              </div>
              <div className="fav-info">
                <h3 className="fav-title">{movie.title}</h3>
                {movie.year && <span className="fav-year">{movie.year}</span>}
                <span className="movie-rating">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="#f59e0b">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  {Number(movie.rating).toFixed(1)}
                </span>
                <button className="remove-btn" onClick={() => handleDelete(movie.id)}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>
                  </svg>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;