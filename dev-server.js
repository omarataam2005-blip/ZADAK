const express = require('express');
const cors = require('cors');
const path = require('path');
const searchHandler = require('./api/search');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname)));

// API Route - Wrapper for the Vercel serverless function
app.post('/api/search', async (req, res) => {
    // Mock the Vercel request object if needed, but Express req is mostly compatible
    await searchHandler(req, res);
});

app.listen(PORT, () => {
    console.log(`
    🚀 ZADAK Server running at: http://localhost:${PORT}
    
    - To view the app: Open http://localhost:${PORT} in your browser
    - Search API: http://localhost:${PORT}/api/search
    `);
});
