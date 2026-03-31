const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE = "https://api.themoviedb.org/3";

export const searchMovies = async (query) => {
  const res = await fetch(
    `${BASE}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=en-US&page=1`
  );
  const data = await res.json();
  return data.results || [];
};

export const getTrending = async () => {
  const res = await fetch(
    `${BASE}/trending/movie/day?api_key=${API_KEY}&language=en-US`
  );
  const data = await res.json();
  return data.results || [];
}; 