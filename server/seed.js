require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Movie = require('./models/Movie');

const initialMovies = [
  { title: "Inception", genre: "Sci-Fi", year: 2010, rating: 8.8, poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400" },
  { title: "The Dark Knight", genre: "Action", year: 2008, rating: 9.0, poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400" },
  { title: "Interstellar", genre: "Sci-Fi", year: 2014, rating: 8.7, poster: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400" },
  { title: "Parasite", genre: "Thriller", year: 2019, rating: 8.5, poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400" },
  { title: "The Godfather", genre: "Crime", year: 1972, rating: 9.2, poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400" },
  { title: "Whiplash", genre: "Drama", year: 2014, rating: 8.5, poster: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400" },
  { title: "Dune: Part Two", genre: "Sci-Fi", year: 2024, rating: 8.5, poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400" },
  { title: "Mad Max: Fury Road", genre: "Action", year: 2015, rating: 8.1, poster: "https://images.unsplash.com/photo-1533488765986-dfa2a9939acd?w=400" },
  { title: "Se7en", genre: "Thriller", year: 1995, rating: 8.6, poster: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=400" },
  { title: "Gladiator", genre: "Action", year: 2000, rating: 8.5, poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400" },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    let seedUser = await User.findOne({ email: 'curator@reelmovies.com' });
    if (!seedUser) {
      const hashedPassword = await bcrypt.hash('Password123!', 10);
      seedUser = await User.create({
        name: 'REELMovies Curator',
        email: 'curator@reelmovies.com',
        password: hashedPassword,
      });
    }

    const existingCount = await Movie.countDocuments();
    if (existingCount === 0) {
      const moviesWithOwner = initialMovies.map((m) => ({ ...m, owner: seedUser._id })); //we want all the movies and the last attribute the owner we just seeded
      await Movie.insertMany(moviesWithOwner); //insert
      console.log('Seeded 10 initial movies successfully!');
    } else {
      console.log(`Database already has ${existingCount} movies. Skipping seed.`);
    }
  } catch (err) {
    console.error('Seed error:', err.message);
  } finally {
    await mongoose.disconnect();
  }
}

seed();