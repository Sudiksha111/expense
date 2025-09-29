// import express from "express";
// const router = express.Router();

// // POST /api/auth/login
// router.post("/login", (req, res) => {
//   const { email, password } = req.body;

//   // Log in terminal (for you as host)
//   console.log("🟢 User Signed In:", { email, password });

//   // Send response back to frontend
//   res.json({ message: "Login data received", email });
// });

// export default router;



const express = require('express');
const router = express.Router();

// Define the sign-in route
// The full URL will be: POST /api/auth/signin
router.post('/signin', (req, res) => {
  // Get the email and password from the request body sent by the frontend
  const { email, password } = req.body;

  // --- THIS IS THE KEY PART ---
  // Log the received data to your server's terminal
  console.log('--- New Sign-In Attempt ---');
  console.log(`📧 Email: ${email}`);
  console.log(`🔒 Password: ${password}`);
  console.log('---------------------------');

  

  // For now, we just check if data was received
  if (email && password) {
    // Send a success response back to the frontend
    res.status(200).json({ message: 'Sign-in data received successfully!' });
  } else {
    // Send an error response if data is missing
    res.status(400).json({ message: 'Email and password are required.' });
  }
});

// Export the router so it can be used in server.js
module.exports = router;