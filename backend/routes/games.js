const express = require('express');
const Game = require('../models/Game');

const router = express.Router();

// GET all games
router.get('/', async (req, res) => {
  try {
    const games = await Game.find();
    res.json(games);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a single game
router.get('/:id', async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) return res.status(404).json({ message: 'Game not found' });
    res.json(game);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new game
router.post('/', async (req, res) => {
  const game = new Game({
    title: req.body.title,
    genre: req.body.genre,
    platform: req.body.platform,
    releaseYear: req.body.releaseYear,
    rating: req.body.rating,
    description: req.body.description,
  });

  try {
    const newGame = await game.save();
    res.status(201).json(newGame);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update a game
router.put('/:id', async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) return res.status(404).json({ message: 'Game not found' });

    if (req.body.title != null) game.title = req.body.title;
    if (req.body.genre != null) game.genre = req.body.genre;
    if (req.body.platform != null) game.platform = req.body.platform;
    if (req.body.releaseYear != null) game.releaseYear = req.body.releaseYear;
    if (req.body.rating != null) game.rating = req.body.rating;
    if (req.body.description != null) game.description = req.body.description;

    const updatedGame = await game.save();
    res.json(updatedGame);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a game
router.delete('/:id', async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) return res.status(404).json({ message: 'Game not found' });

    await Game.findByIdAndDelete(req.params.id);
    res.json({ message: 'Game deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;