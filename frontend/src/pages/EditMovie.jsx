// src/pages/EditMovie.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

const CATEGORIES = ["Action", "Comedy", "Horror", "Romance", "Sci-Fi", "Drama", "Thriller", "Animation"];

const EditMovie = () => {
  const { id } = useParams(); // grabs :id from the URL
  const navigate = useNavigate();

  const [form, setForm] = useState(null); // null until movie data is loaded
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // load the existing movie so the form starts pre-filled
  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const { data } = await api.get(`/movies/${id}`);
        setForm(data.movie);
      } catch (err) {
        setError("Could not load this movie");
      }
    };
    fetchMovie();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      // our backend uses PATCH (not PUT) for updates
      // if this movie belongs to someone else, backend responds with 403
      await api.patch(`/movies/${id}`, form);
      navigate("/my-collection");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update movie");
    } finally {
      setSubmitting(false);
    }
  };

  if (!form) return <p className="loading-text">Loading movie...</p>;

  return (
    <div className="page-container">
      <form className="movie-form" onSubmit={handleSubmit}>
        <h2>Edit Movie</h2>

        {error && <p className="form-error">{error}</p>}

        <label>Title</label>
        <input name="title" value={form.title} onChange={handleChange} required />

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          required
        />

        <div className="form-row">
          <div>
            <label>Category</label>
            <select name="category" value={form.category} onChange={handleChange}>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Release Year</label>
            <input
              type="number"
              name="releaseYear"
              value={form.releaseYear}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <label>Poster Image URL</label>
        <input name="posterUrl" value={form.posterUrl} onChange={handleChange} required />

        <label>Trailer / Streaming Link (YouTube)</label>
        <input name="trailerUrl" value={form.trailerUrl} onChange={handleChange} required />

        <label>Rating (0-10)</label>
        <input
          type="number"
          name="rating"
          min="0"
          max="10"
          value={form.rating}
          onChange={handleChange}
        />

        <button type="submit" disabled={submitting}>
          {submitting ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default EditMovie;
