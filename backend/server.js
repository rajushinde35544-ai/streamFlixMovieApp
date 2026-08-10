const dns = require('dns');
dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
])  

require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');

// requiring routes
const authRoutes = require('./Routes/authRoutes');
const movieRoutes = require('./Routes/movieRoutes');


// middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// db connection
connectDB();

// routes 
app.use('/',authRoutes);
app.use('/movies',movieRoutes);

// global test route
app.get('/',(req,res)=>{
    res.send("<h1> backend is running successfully </h1>")
})

app.listen(PORT,()=>{
    console.log(`Server is connected to port : ${PORT}`)
})
