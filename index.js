const express = require('express');

const dotenv = require("dotenv");
dotenv.config();
const app = express();

const PORT = process.env.PORT|| 3000;

app.get('/',(req,res)=>{
  res.send('Hello, it is a home page');
});

app.listen(PORT,()=>{
  console.log(`App is listening on ${PORT}`)
});