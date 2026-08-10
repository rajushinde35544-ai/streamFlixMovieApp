// src/pages/MyCollection.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import api from "../api/axios";
import MovieCard from "../components/MovieCard";

const MyCollection = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyMovies = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/movies/my");
      setMovies(data.movies);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyMovies();
  }, []);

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
      <div className="page-header">
        <h1>My Collection</h1>
        <Link to="/add-movie" className="btn-primary">
          <Plus size={16} /> Add New
        </Link>
      </div>

      {loading ? (
        <div className="skeleton-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton-card" />
          ))}
        </div>
      ) : movies.length === 0 ? (
        <p className="empty-text">
          You haven't added anything yet. <Link to="/add-movie">Add your first movie!</Link>
        </p>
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

export default MyCollection;
