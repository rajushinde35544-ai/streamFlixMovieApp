const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        // only these categories are allowed - keeps our data clean
        enum: ['Action', 'Comedy', 'Horror', 'Romance', 'Sci-Fi', 'Drama', 'Thriller', 'Animation']
    },
    posterUrl: {
        type: String,
        required: true
    },
    // link to a YouTube trailer (or full movie link) used on the streaming page
    trailerUrl: {
        type: String,
        required: true
    },
    releaseYear: {
        type: Number,
        required: true
    },
    rating: {
        type: Number,
        default: 0
    },
    // links this movie to the user who added it
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User'
    }
});

const Movie = mongoose.model('Movie', movieSchema);
module.exports = { Movie };
