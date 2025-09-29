// Import required packages
const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Loads environment variables from .env file

// Import routes
const authRoutes = require('./routes/auth');

// Initialize the express app
const app = express();

// --- Middleware ---
// Enable Cross-Origin Resource Sharing (CORS) so your frontend can make requests
app.use(cors());
// Enable the express app to parse JSON formatted request bodies
app.use(express.json());

// --- Routes ---
// All routes defined in auth.js will be prefixed with /api/auth
app.use('/api/auth', authRoutes);

// Define the port from the environment variables, or default to 3001
const PORT = process.env.PORT || 3001;

// Start the server and listen for incoming requests
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});