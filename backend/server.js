const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ✅ MIDDLEWARE (VERY IMPORTANT)
app.use(cors());
app.use(express.json());

// ✅ ROUTES IMPORT
const workerRoutes = require('./routes/workerRoutes');

// ✅ ROUTES USE
app.use('/api/workers', workerRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('Backend is running 🚀');
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected ✅'))
  .catch(err => console.log(err));

// Start server
app.listen(5000, () => {
  console.log('Server running on port 5000');
});
