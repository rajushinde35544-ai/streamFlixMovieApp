const { Movie } = require('../Model/Movie');
const { User } = require('../Model/User');

// get all movies (supports ?search= and ?category= for filtering)
const getAllMovies = async (req, res) => {
    try {
        const { search, category } = req.query;

        // build the filter object based on what was sent in the query string
        let filter = {};

        if (search) {
            // "i" makes the search case-insensitive, so "batman" also matches "Batman"
            filter.title = { $regex: search, $options: "i" };
        }

        if (category) {
            filter.category = category;
        }

        // populate("user", "name") swaps the raw user ID for just their name,
        // so the frontend can show "Added by <name>" on every card
        const movies = await Movie.find(filter).populate('user', 'name').sort({ _id: -1 }); // newest first

        return res.status(200).json({
            message: "Movies fetched Successfully",
            movies
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// get only the logged-in user's own movies ("My Collection")
const getMyMovies = async (req, res) => {
    try {
        const user = await User.findOne({ email: req.user.email });
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const movies = await Movie.find({ user: user._id }).sort({ _id: -1 });
        return res.status(200).json({
            message: "My movies fetched Successfully",
            movies
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// get a single movie (used on the Movie Details / Streaming page)
const getMovieById = async (req, res) => {
    try {
        let { id } = req.params;
        const movie = await Movie.findById(id).populate('user', 'name');
        if (!movie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        return res.status(200).json({
            message: "Movie found",
            movie
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// get movies with the SAME category as the given movie (for "Recommended Movies")
const getRecommendedMovies = async (req, res) => {
    try {
        let { id } = req.params;

        const currentMovie = await Movie.findById(id);
        if (!currentMovie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        // same category, but exclude the movie itself, limit to 6 results
        const recommended = await Movie.find({
            category: currentMovie.category,
            _id: { $ne: currentMovie._id }
        }).populate('user', 'name').limit(6);

        return res.status(200).json({
            message: "Recommended movies fetched Successfully",
            movies: recommended
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// add movie
const addMovie = async (req, res) => {
    try {
        let { title, description, category, posterUrl, trailerUrl, releaseYear, rating } = req.body;

        if (!title || !description || !category || !posterUrl || !trailerUrl || !releaseYear) {
            return res.status(400).json({
                message: "Fields are missing"
            });
        }

        // find the logged-in user from the token
        let user = await User.findOne({ email: req.user.email });

        // create movie and link it to this user
        const movie = await Movie.create({
            title,
            description,
            category,
            posterUrl,
            trailerUrl,
            releaseYear,
            rating,
            user: user._id
        });

        return res.status(201).json({
            message: "Movie created successfully",
            movie
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// update movie
const updateMovie = async (req, res) => {
    try {
        let { id } = req.params;
        let { title, description, category, posterUrl, trailerUrl, releaseYear, rating } = req.body;

        // find movie
        let movie = await Movie.findById(id);
        if (!movie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        // find user
        const user = await User.findOne({ email: req.user.email });
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // ownership check - only the user who added this movie can update it
        if (!movie.user || movie.user.toString() !== user._id.toString()) {
            return res.status(403).json({
                message: "Forbidden: You do not own this movie"
            });
        }

        // only update fields that were actually sent
        movie.title = title !== undefined ? title : movie.title;
        movie.description = description !== undefined ? description : movie.description;
        movie.category = category !== undefined ? category : movie.category;
        movie.posterUrl = posterUrl !== undefined ? posterUrl : movie.posterUrl;
        movie.trailerUrl = trailerUrl !== undefined ? trailerUrl : movie.trailerUrl;
        movie.releaseYear = releaseYear !== undefined ? releaseYear : movie.releaseYear;
        movie.rating = rating !== undefined ? rating : movie.rating;

        await movie.save();
        return res.status(200).json({
            message: "Movie updated successfully",
            movie
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// delete movie
const deleteMovie = async (req, res) => {
    try {
        const { id } = req.params;
        const movie = await Movie.findById(id);
        if (!movie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        const user = await User.findOne({ email: req.user.email });
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // ownership check - same rule as update
        if (!movie.user || movie.user.toString() !== user._id.toString()) {
            return res.status(403).json({
                message: "Forbidden: you do not own this movie"
            });
        }

        await Movie.findByIdAndDelete(id);
        return res.status(200).json({
            message: "Movie deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

module.exports = {
    getAllMovies,
    getMyMovies,
    getMovieById,
    getRecommendedMovies,
    addMovie,
    updateMovie,
    deleteMovie
};
