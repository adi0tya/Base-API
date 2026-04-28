require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');

// Route files
const authRoutes = require('./routes/authRoutes');
const apiConfigRoutes = require('./routes/apiConfigRoutes');
const liveApiRoutes = require('./routes/liveApiRoutes');

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/configs', apiConfigRoutes);
app.use('/api/live', liveApiRoutes); // THE ENGINE

// Base route
app.get('/', (req, res) => {
  res.send('API Generator Backend is running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in mode on port ${PORT}`);
});
