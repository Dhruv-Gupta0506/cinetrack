const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const apiRoutes = require('./routes/index'); // The central hub we created

const app = express();

app.use(express.json()); // Allows the server to read JSON from req.body
app.use(express.urlencoded({ extended: true })); // Allows reading URL encoded data
app.use(cookieParser()); // Allows the server to read cookies (for your JWT)

app.use(cors({
    origin: 'http://localhost:5173', 
    credentials: true // 
}));


app.get('/health', (req, res) => {
    res.status(200).json({ status: "OK", message: "Server is healthy" });
});


app.use('/api', apiRoutes); 

module.exports = app;