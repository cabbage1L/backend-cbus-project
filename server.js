const express = require('express')
const { readdirSync } = require('fs');

const app = express();
app.use(express.json());

readdirSync('./Routes').map((r) => app.use('/api', require('./Routes/' + r)))

app.listen(3000, ()=> {
    console.log("server is runing on port 3000")
})