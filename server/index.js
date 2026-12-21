const express = require('express');

const app = express();
const PORT = 5000;

app.get('/', (req, res) => {
    res.json({ message: 'REELMovies API is running!' });
});

app.listen(PORT);
