
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./dbConnect/db');
const userRoutes = require('./Routes/userRoute');

const server = express();

server.use(cors());
server.use(express.json());

// Register user routes
server.use(userRoutes);

server.get('/', (req, res) => {
    res.send('TasteTrove Backend is Running!');
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

connectDB();
