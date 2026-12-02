require('dotenv').config();
const express = require('express');
const cors = require('cors');
const routes = require('./routes/route');

const server = express();
require('./dbConnect/db')

server.use(cors());
server.use(express.json());
server.use(routes)


const PORT=3000

server.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});