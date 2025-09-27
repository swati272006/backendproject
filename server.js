

//import express from "express";
const express = require("express");
let server =express();
//create an api which returns hello world
server.get("/",(req,res)=>{
    res.json("hello world");
}) 

server.get("/health",(req,res)=>{
    res.json("Ok,server is up and running....");
})

server.get("/page",(req,res)=>{
    res.sendFile("./index.html",{root:__dirname});
    
})


server.get("/page1",(req,res)=>{
    res.sendFile("./product1.html",{root:__dirname});
})


server.get("/page2",(req,res)=>{
    res.sendFile("./cart.html",{root:__dirname});
})


server.listen(7000,()=>{
    console.log("server is running on port 7000");
})  