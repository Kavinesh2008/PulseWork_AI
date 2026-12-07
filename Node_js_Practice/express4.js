const express = require('express')
const kavin = require('./Kavin');
const app = express();
kavin.doSomething();

app.listen(8888,()=>{
    console.log("Server started at 8888")
})