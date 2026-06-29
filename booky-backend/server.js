const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

// Middleware to allow cross-origin requests from React and parse JSON bodies
app.use(cors());
app.use(express.json());

// In-Memory Data Storage (Matches your Figma library requirements)
let books = [
    {
        id: 1,
        title: "The Psychology of Money",
        author: "Morgen Housel",
        category: "Finance & Economics",
        page: 320,
        description: "Timeless lessons on wealth, consequences, and happiness.",
        status: "Available"
    }
];

// 1. Fetch Book Records Route
app.get('/api/books', (req, res) => {
    res.json(books);
});

// Boot the network listener
app.listen(port, () => {
    console.log(`Kitchen API engine running on http://localhost:${PORT}`);
});