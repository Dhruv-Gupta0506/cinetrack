const router = require('express').Router();
const axios = require('axios');
const Movie = require('../models/movies');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/search', async (req, res) => {
    try {
        const query = req.query.q;
        const apiKey = process.env.OMDB_API_KEY;
        if (!query) {
            return res.status(400).json({ message: "Search query is required" });
        }
        const response = await axios.get(`http://www.omdbapi.com/?apikey=${apiKey}&s=${query}`);
        if (response.data.Response === "True") {
            res.json(response.data.Search);
        } else {
            res.json([]);
        }
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch from OMDb" });
    }
});

router.use(authMiddleware);

router.post('/', async (req, res) => {
    try {
        const { title, imdbId, posterPath, description, releaseDate } = req.body;
        const newMovie = new Movie({
            userId: req.user.id, 
            title,
            imdbId,
            posterPath,
            description,
            releaseDate
        });
        const savedMovie = await newMovie.save();
        res.status(201).json(savedMovie);
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ message: "Movie already in your watchlist" });
        }
        res.status(400).json({ error: err.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const movies = await Movie.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json(movies);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.patch('/:id', async (req, res) => {
    try {
        const movie = await Movie.findOne({ _id: req.params.id, userId: req.user.id });

        if (!movie) {
            return res.status(404).json({ message: "Movie not found in your list" });
        }

        movie.isWatched = !movie.isWatched;
        await movie.save();
        
        res.json({ message: "Status updated", isWatched: movie.isWatched });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const deletedMovie = await Movie.findOneAndDelete({ 
            _id: req.params.id, 
            userId: req.user.id 
        });
        if (!deletedMovie) {
            return res.status(404).json({ message: "Movie not found" });
        }
        res.json({ message: "Movie removed from watchlist" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;