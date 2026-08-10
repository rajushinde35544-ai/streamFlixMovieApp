// src/components/MovieCard.jsx
// A single movie card. Clicking it opens the Movie Details / Streaming page.
// Edit/Delete buttons only show if the logged-in user owns this movie.

import { Link } from "react-router-dom";
import { Star, Play, Pencil, Trash2, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const MovieCard = ({ movie, onDelete }) => {
  const { user } = useAuth();

  // movie.user can be a plain ID string (from list endpoints) OR
  // a populated object { _id, name } (from the details endpoint)
  const ownerId = movie.user?._id || movie.user;
  const isOwner = user && ownerId === user.id;
  const ownerName = movie.user?.name; // only available when the backend populated it

  // stops the click from bubbling up to the card link when pressing Edit/Delete
  const stopBubble = (e) => e.stopPropagation();

  return (
    <Link to={`/movie/${movie._id}`} className="movie-card">
      <div className="movie-poster-wrapper">
        <img src={movie.posterUrl} alt={movie.title} className="movie-poster" />

        <span className="rating-badge">
          <Star /> {movie.rating}
        </span>

        <span className="play-hint">
          <Play size={18} fill="#fff" />
        </span>

        <div className="movie-overlay">
          <p className="movie-description">{movie.description}</p>
        </div>
      </div>

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <div className="movie-tags">
          <span className="tag tag-category">{movie.category}</span>
          <span className="tag">{movie.releaseYear}</span>
        </div>

        {/* shows who added this movie, so you can tell your own from the community's */}
        {ownerName && (
          <p className="movie-owner">
            <User size={12} /> {isOwner ? "Added by you" : `Added by ${ownerName}`}
          </p>
        )}

        {isOwner && (
          <div className="movie-actions" onClick={stopBubble}>
            <Link to={`/edit-movie/${movie._id}`} className="btn-edit">
              <Pencil size={13} /> Edit
            </Link>
            <button className="btn-delete" onClick={() => onDelete(movie._id)}>
              <Trash2 size={13} /> Delete
            </button>
          </div>
        )}
      </div>
    </Link>
  );
};

export default MovieCard;
