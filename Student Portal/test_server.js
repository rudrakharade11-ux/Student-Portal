// test_server.js
const express = require('express');
const app = express();
const PORT = 3001; // Different port

app.get('/', (req, res) => res.send('Server is up!'));

app.listen(PORT, () => {
    console.log(`Test server running on http://localhost:${PORT}`);
    process.exit(0); // Exit immediately after starting for verification
});
