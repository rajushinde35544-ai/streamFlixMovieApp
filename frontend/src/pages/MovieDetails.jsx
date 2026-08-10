// src/pages/MovieDetails.jsx
// Shows one movie in full detail: poster, info, an embedded YouTube trailer,
// and a "Recommended Movies" row of similar movies (same category).

import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, Clapperboard, User } from "lucide-react";
import api from "../api/axios";
import MovieCard from "../components/MovieCard";
import { getYouTubeEmbedUrl } from "../utils/youtube";

const MovieDetails = () => {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        // 1. get the movie itself
        const movieRes = await api.get(`/movies/${id}`);
        setMovie(movieRes.data.movie);

        // 2. get similar movies (same category), for the recommended row
        const recRes = await api.get(`/movies/${id}/recommended`);
        setRecommended(recRes.data.movies);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
    // scroll to top whenever we open a new movie's page
    window.scrollTo(0, 0);
  }, [id]);

  // used to refresh the recommended list if a recommended movie gets deleted
  const handleDelete = async (movieId) => {
    if (!window.confirm("Delete this movie?")) return;
    try {
      await api.delete(`/movies/${movieId}`);
      setRecommended((prev) => prev.filter((m) => m._id !== movieId));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete");
    }
  };

  if (loading) return <p className="loading-text">Loading movie...</p>;
  if (!movie) return <p className="empty-text">Movie not found.</p>;

  return (
    <div className="page-container">
      <Link to="/" className="back-link">
        <ArrowLeft size={15} /> Back to Browse
      </Link>

      {/* -------- MOVIE INFO + STREAMING SECTION (cinematic blurred backdrop) -------- */}
      <div className="details-hero">
        <div
          className="details-backdrop"
          style={{ backgroundImage: `url(${movie.posterUrl})` }}
        />
        <div className="details-layout">
          <img src={movie.posterUrl} alt={movie.title} className="details-poster" />

          <div className="details-info">
            <h1>{movie.title}</h1>

            <div className="movie-tags">
              <span className="tag tag-category">{movie.category}</span>
              <span className="tag">{movie.releaseYear}</span>
              <span className="tag" style={{ color: "var(--gold)" }}>
                <Star size={12} style={{ verticalAlign: -2 }} fill="var(--gold)" /> {movie.rating}/10
              </span>
            </div>

            <p className="details-description">{movie.description}</p>

            {movie.user?.name && (
              <p className="details-added-by">
                <User size={13} /> Added by {movie.user.name}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* -------- EMBEDDED YOUTUBE TRAILER / STREAMING PLAYER -------- */}
      <div className="video-section">
        <h2>
          <Clapperboard size={20} /> Watch Trailer
        </h2>
        <div className="video-wrapper">
          <iframe
            src={getYouTubeEmbedUrl(movie.trailerUrl)}
            title={`${movie.title} trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>

      {/* -------- RECOMMENDED MOVIES (horizontal scroll "film reel") -------- */}
      {recommended.length > 0 && (
        <div className="recommended-section">
          <h2>Recommended in {movie.category}</h2>
          <div className="recommended-scroll">
            {recommended.map((rec) => (
              <MovieCard key={rec._id} movie={rec} onDelete={handleDelete} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetails;
