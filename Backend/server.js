const express = require('express');
const cors=require('cors')
const mongoose = require('mongoose');
const userRoutes = require('./Routes/LoginRoute');
require('dotenv').config();
const connectdb=require('./config/config')

const app = express();
app.use(cors());
// Middleware
app.use(express.json());

// Routes
app.use('/users', userRoutes);

// MongoDB Connection
connectdb()

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
