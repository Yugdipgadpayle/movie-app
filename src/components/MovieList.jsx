import MovieCard from "./MovieCard";

const MovieList = ({ movies, user }) => {
  if (!movies || movies.length === 0) return null;

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} user={user} />
      ))}
    </div>
  );
};

export default MovieList;