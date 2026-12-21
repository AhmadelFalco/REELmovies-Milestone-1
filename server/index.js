require('dotenv').config();   // here when the library of dotenv is loaded, it will load the variables from the .env file to the environment variables (process.env)
const express = require('express'); //here the exprss framework is loaded 
const mongoose = require('mongoose'); // here we lode the mongoose library so we can connect to mongo

const app = express(); //here we build the server using express framework
const PORT = process.env.PORT;

app.use(express.json());
// Register Express's built-in JSON middleware:
// it parses incoming JSON request bodies and exposes them on req.body way

app.get('/', (req, res) => {
  res.json({ message: 'REELMovies API is running!' });
});

mongoose
.connect(process.env.MONGO_URI)
.then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT);
  }).catch((err) => {
    console.error('MongoDB connection error:', err.message);
  });