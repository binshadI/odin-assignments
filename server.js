const http = require('http');
const express = require('express');
const app = express();
const port = 8080;
const path = require('path');
const fs = require('fs');
const { title } = require('process');

app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'/index.html'))
});
app.get('/about',(req,res)=>{
    res.sendFile(path.join(__dirname,'/about.html'));
});
app.get('/contact-me',(req,res)=>{
    res.sendFile(path.join(__dirname,'/contact-me.html'));
});
app.use((req,res)=>{
    res.status(404).sendFile(path.join(__dirname,'/404.html'))
});
app.listen(port,()=>{
    console.log("server started...");
})