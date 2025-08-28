const express = require('express');
const app = express();

app.use(express.json());


app.use('/test', (req, res) => {
    res.send('hello world');
})



module.exports = app;