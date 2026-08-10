const express = require('express');
const router = express.Router();

const {
    getAllMovies,
    getMyMovies,
    getMovieById,
    getRecommendedMovies,
    addMovie,
    updateMovie,
    deleteMovie
} = require('../controllers/movieController');

const { protectAuth } = require('../middleware/auth');

// NOTE: "/my" must come BEFORE "/:id", otherwise Express thinks
// "my" is an :id value and calls the wrong controller!
router.get('/my', protectAuth, getMyMovies);

router.get('/', getAllMovies);                       // public - browse & search all movies
router.get('/:id', getMovieById);                     // public - movie details/streaming page
router.get('/:id/recommended', getRecommendedMovies); // public - similar movies by category

router.post('/', protectAuth, addMovie);
router.patch('/:id', protectAuth, updateMovie);
router.delete('/:id', protectAuth, deleteMovie);

module.exports = router;
