const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const morgan = require('morgan');

const petRoutes = require('./routes/petRoutes');

dotenv.config();
const app = express();



mongoose.connect(process.env.DB_URI)
mongoose.connection.on('connected', () => {
  console.log('Connected to MongoDB'); 
});

app.use(express.json());
app.use(morgan('dev'));
app.use('/pets', petRoutes);


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});