const express = require('express');
const connectDB = require('./db/connection');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
 connectDB();
app.get('/', (req,res) => {
    res.send("Hello, I'm listening to you");
});

const port = process.env.PORT;

app.listen(process.env.PORT || port);
console.log('Web Server is listening at port ' + (port));