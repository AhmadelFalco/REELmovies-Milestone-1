const express = require('express');
const Movie = require('../models/Movie');
const requireAuth = require('../middleware/auth');

const router = express.Router();

// 1) GET all movies (public)
router.get('/', async (req, res) => {
    try {
        const movies = await Movie.find()
            .populate('owner', 'name email') // like join
            .sort({ createdAt: -1 });
        res.json(movies);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch movies.' });
    }
});

// 2) GET one movie by ID (public)
router.get('/:id', async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id).populate('owner', 'name email');   //req.params.id is :id  of the /:id route
        if (!movie) {
            return res.status(404).json({ error: 'Movie not found.' });
        }
        res.json(movie);
    } catch (err) {
        res.status(400).json({ error: 'Invalid movie ID.' });
    }
});

// 3) POST create a movie (logged-in users only)
router.post('/', requireAuth, async (req, res) => {
    try {
        const { title, genre, year, rating, poster } = req.body;

        if (!title || !genre || year === undefined || rating === undefined || !poster) {
            return res.status(400).json({ error: 'All movie fields are required.' });
        }

        const movie = await Movie.create({
            title,
            genre,
            year: Number(year),
            rating: Number(rating),
            poster,
            owner: req.session.userId,
        });

        const populated = await movie.populate('owner', 'name email');
        res.status(201).json(populated);
    } catch (err) {
        res.status(400).json({ error: err.message || 'Failed to create movie.' });
    }
});

// 4) PUT update a movie (owner only)
router.put('/:id', requireAuth, async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) {
            return res.status(404).json({ error: 'Movie not found.' });
        }

        if (movie.owner.toString() !== req.session.userId) {
            return res.status(403).json({ error: 'Forbidden: you can only edit your own movies.' });
        }

        const { title, genre, year, rating, poster } = req.body;
        if (title !== undefined) movie.title = title;
        if (genre !== undefined) movie.genre = genre;
        if (year !== undefined) movie.year = Number(year);
        if (rating !== undefined) movie.rating = Number(rating);
        if (poster !== undefined) movie.poster = poster;

        await movie.save();
        const populated = await movie.populate('owner', 'name email');
        res.json(populated);
    } catch (err) {
        res.status(400).json({ error: err.message || 'Failed to update movie.' });
    }
});

// 5) DELETE a movie (owner only)
router.delete('/:id', requireAuth, async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) {
            return res.status(404).json({ error: 'Movie not found.' });
        }

        if (movie.owner.toString() !== req.session.userId) {
            return res.status(403).json({ error: 'Forbidden: you can only delete your own movies.' });
        }

        await movie.deleteOne();
        res.json({ message: 'Movie deleted successfully.', id: req.params.id });
    } catch (err) {
        res.status(400).json({ error: 'Failed to delete movie.' });
    }
});

module.exports = router;