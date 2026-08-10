// src/pages/Home.jsx
import { useState, useEffect } from "react";
import api from "../api/axios";
import MovieCard from "../components/MovieCard";
import SearchFilter from "../components/SearchFilter";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const params = {};
        if (search) params.search = search;
        if (category) params.category = category;

        // backend wraps the array inside { message, movies }
        const { data } = await api.get("/movies", { params });
        setMovies(data.movies);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    // debounce: wait 400ms after typing stops, so we don't call the API on every keystroke
    const delay = setTimeout(fetchMovies, 400);
    return () => clearTimeout(delay);
  }, [search, category]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this movie?")) return;
    try {
      await api.delete(`/movies/${id}`);
      setMovies((prev) => prev.filter((m) => m._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete");
    }
  };

  return (
    <div className="page-container">
      <div className="hero-banner">
        <h1>Unlimited Movies, Anytime</h1>
        <p>Browse what the StreamFlix community is sharing 🍿</p>
        {!user && <p className="hero-cta">Sign up to add your own favorites!</p>}
      </div>

      <SearchFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />

      {loading ? (
        <div className="skeleton-grid">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="skeleton-card" />
          ))}
        </div>
      ) : movies.length === 0 ? (
        <p className="empty-text">No movies found. Try a different search!</p>
      ) : (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie._id} movie={movie} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
