// Import express
const express = require('express');

// Import cors
const cors = require('cors');

// Express store in application
const application = express();

// Create port 5000
const PORT = process.env.PORT || 5000;

// Use cors middleware
application.use(cors());

// Use JSON middleware
application.use(express.json());

// Client request to server
application.get('/', (req, res) => {
    res.send('API is working');
});

// Application check port
application.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
