const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config()
const skillsRoute = require('./routes/skills');
const projectsRoute = require('./routes/projects');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api', skillsRoute);
app.use('/api', projectsRoute);

// Root test route
app.get('/', (req, res) => res.send('Server is running'));

// MongoDB connection
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Database Connection Error:', err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
