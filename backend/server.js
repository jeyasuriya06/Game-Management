const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://suriya:suriya@cluster0.zgotw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
const gamesRouter = require('./routes/games');
app.use('/api/games', gamesRouter);

// Serve frontend (React build)
app.use(express.static(path.join(__dirname, '../game-management/build')));

// ✅ Use regex for catch-all (Express 5 fix)
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, '../game-management/build', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
