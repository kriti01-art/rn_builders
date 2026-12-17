
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static website files
app.use(express.static(path.join(__dirname, 'public')));

// Start server
app.listen(PORT, () => {
    console.log(`R.N. Builders website running at http://localhost:${PORT}`);
});
