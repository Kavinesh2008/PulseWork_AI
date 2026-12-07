const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const userModel = require('./Schemas/UserSchema');
const foodModel = require('./Schemas/FoodSchema');

const app = express();
app.use(express.json()); // MiddleWare to get data from the client

app.post('/register',(req,res)=>
{
    let userData  = req.body;
    try{
        bcrypt.hash(userData.password,10,async(err,hashedPassword)=>{
        if(!err){
            userData.password = hashedPassword;
            let data = await userModel.create(userData);
            res.status(201).send({"message":"User registered successfully"});
        }
        else{
            console.log(err);
        }
    })
    }
    catch(err){
        console.log(err);
    }
})

app.post('/login',async(req,res)=>{
    let userData = req.body;
    try{
        let data = await userModel.findOne({email:userData.email});
        if(data){
            bcrypt.compare(userData.password,data.password,(err,success)=>{
                if(success){
                    jwt.sign(data.email,"kavin@3",(err,token)=>{
                        if(!err){
                            res.status(201).send({"message":"Token generated successfully","token":token});
                        }else{
                            res.send("Token generation failed");
                        }
                    })
                }else{
                    res.send("Password not valid");
                }
            })
        }else{
            res.send("Email not found");
        }
    }
    catch(err){
        console.log(err);
    }
})

app.get('/foods',async(req,res)=>{
    try{
        let data = await foodModel.find();
        res.send(data);
    }catch(err){
        console.log(err);
    }
})

app.get("/foods/:id",async(req,res)=>{
    let id = req.params.id;
    try{
        let data = await foodModel.findOne({_id:id});
        res.send(data);
    }catch(err){
        console.log(err);
    }
})

mongoose.connect('mongodb://localhost:27017/Nutrify')
.then(()=>{
    console.log("connected to mongoDB");
})
.catch((err)=>{
    console.log(err);
})

app.listen(7175,()=>{
    console.log("Server started on port 7175");
})