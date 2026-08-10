// src/pages/AddMovie.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Film } from "lucide-react";
import api from "../api/axios";

const CATEGORIES = ["Action", "Comedy", "Horror", "Romance", "Sci-Fi", "Drama", "Thriller", "Animation"];

const AddMovie = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Action",
    posterUrl: "",
    trailerUrl: "",
    releaseYear: "",
    rating: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  // one handler for every input - uses the input's "name" to know which field to update
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await api.post("/movies", form);
      navigate("/my-collection");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add movie");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <form className="movie-form" onSubmit={handleSubmit}>
        <h2>Add a Movie</h2>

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
        <input
          name="posterUrl"
          placeholder="https://..."
          value={form.posterUrl}
          onChange={handleChange}
          required
        />

        <label>Trailer / Streaming Link (YouTube)</label>
        <input
          name="trailerUrl"
          placeholder="https://www.youtube.com/watch?v=..."
          value={form.trailerUrl}
          onChange={handleChange}
          required
        />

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
          <Film size={16} /> {submitting ? "Adding..." : "Add to StreamFlix"}
        </button>
      </form>
    </div>
  );
};

export default AddMovie;
