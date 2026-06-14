require('dotenv').config()
const express = require('express');
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
  console.log("I'm a elon musk;");
  res.send("i am a twitter as well as elon musk");
  res.send("i am a twitter");
})

// after making .env file and add content at index file then we change the port name in below instruction;
// PORT -> process.env.PORT;
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
  console.log("bahenchod");
})

// we make a server that listen on "/" and "/twitter" also;