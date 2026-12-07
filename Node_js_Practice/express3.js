const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const limiter = require('express-rate-limit');
const helmet = require('helmet');

const app = express();
app.use(helmet());
app.use(express.json())

let range = limiter.rateLimit({
    windowMs:5*60*1000,//5 minutes
    limit:5,
    message:"Too many requests, Please try again some times later"
})

//MiddleWare
function middleWare(req,res,next){
    let token = req.headers.authorization.split(" ")[1];
    if(!token){
        res.send("Token not found");
    } 
    jwt.verify(token,"kavin@3",(err,success)=>{
        if(success)
        {
            next();
        }
        else{
            res.send("Token is invalid");
        }
    });
}

//User Schema
//Creating a schema
let plantSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please enter a name"],
        min:[2,"Please give atleast 2 characters"]
    },
    type:{
        type:String,
        enum:["Indoor","Outdoor"],
        required:[true,"Please mention plant type"]
    },
    soilType:{
        type:String,
        enum:["Red soil","Black soil","Alluvial soil"],
        required:[true,"Please mention soil type"]
    },
    plantCategory:{
        type:String,
        enum:["Flower","Fruits","Vegetables","Insectivorous","Herbs"],
        required:[true,"Please mention plant category"]
    }
},{timestamps:true})

//Connecting to model
let plantModel = mongoose.model("plants",plantSchema);

//Creating endpoints
app.get("/plants",range,middleWare,(req,res)=>{
    plantModel.find()
    .then((data)=>{
        res.send(data);
    })
    .catch((err)=>{
        res.send(err);
    })
})

//Getting a specific plant
app.get("/plants/:id",middleWare,(req,res)=>{
    let userId = req.params.id;
    plantModel.findOne({_id:userId})
    .then((data)=>res.send(data))
    .catch((err)=>console.log(err));
})

app.post("/plants",middleWare,(req,res)=>{
    let userData = req.body;
    plantModel.create(userData)
    .then(()=>{
        res.send({"message":"Plant data created successfully"});
    })
    .catch((err)=>{
        res.send(err);
    })
})
app.put("/plants",middleWare,(req,res)=>{
})

app.patch("/plants/:id",middleWare,(req,res)=>{
    // res.send("Patch is working")
    let userData = req.body;
    let userId = req.params.id;
    res.send(
        {
            data:userData,
            id:userId
        }
    )
    plantModel.findByIdAndUpdate(userId,userData)
    .then(()=>res.send("Plant Data Updated"))
    .catch((err)=>console.log(err));
})

app.delete("/plants/:id",middleWare,(req,res)=>{
    let userId = req.params.id;
    plantModel.findByIdAndDelete(userId)
    .then(()=>res.send("Plant data deleted successfully"))
    .catch((err)=>console.log(err));
})


let userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please enter the name"],
        min:[3,"please enter minimum 3 characters"]
    },
    age:{
        type:Number,
        required:[true,"Please enter the age"],
        min:[18,"Minimum age must be 18"],
        max:[70,"Maximum age must be 70"]
    },
    email:{
        type:String,
        required:[true,"Please enter your email"],
        unique:[true,"Email is already registered"]
    },
    password:{
        type:String,
        required:[true,"Please enter your password"],
        min:[6,"Password must contain at least 6 characters"]
    }
},{timestamps:true})

//Model creation
let userModel = mongoose.model("users",userSchema);

//Registration Endpoints
app.get("/users",(req,res)=>{
    userModel.find()
    .then((data)=>{
        res.send(data);
    })
    .catch((err)=>{
        console.log(err);
    })
})

app.get("/users/:id",(req,res)=>{
    let userId = req.params.id;
    userModel.findOne({_id:userId})
    .then((data)=>res.send(data))
    .catch((err)=>res.send(err));
})

// app.post("/users",(req,res)=>{
//     let userData = req.body;
//     //salt=10
//     bcrypt.hash(userData.password,10,(err,hashedPassword)=>{
//         if(!err){
//             userData.password=hashedPassword;
//              userModel.create(userData)
//             .then((data)=>{
//                  res.send("User Registered successfully")
//             })
//              .catch((err)=>{
//                  console.log(err);
//              })
//         }else{
//             console.log(err);
//         }
//     })
// })
app.post("/users",(req,res)=>{
    let newData = req.body;
    bcrypt.hash(newData.password,10,(err,hashedPassword)=>{
        if(!err)
        {
            newData.password = hashedPassword;
            userModel.create(newData)
            .then(()=>res.send("User Registered successfully"))
            .catch((err)=>console.log(err));
        }
        else{
            console.log(err);
        }
    })
})

app.put("/users/:id",(req,res)=>{
    let userId = req.params.id;
    let userData = req.body;
    res.send(
        {
            data:userData,
            id:userId
        }
    )
    userModel.findByIdAndUpdate(userId,userData)
    .then(()=>res.send("User Updated successfully"))
    .catch((err)=>res.send(err));
})

app.patch("/users/:id",(req,res)=>{
    let userId = req.params.id;
    let userData = req.body;
    res.send(
        {
            data:userData,
            id:userId
        }
    )
    userModel.findByIdAndUpdate(userId,userData)
    .then(()=>res.send("User Updated successfully"))
    .catch((err)=>res.send(err));
})

app.delete("/users/:id",(req,res)=>{
    let userId = req.params.id;
    userModel.findByIdAndDelete(userId)
    .then(()=>res.send("User deleted successfully"))
    .catch((err)=>console.log(err));
})

app.post("/login",range,(req,res)=>{
    let userData = req.body;
    userModel.findOne({email:userData.email})
    .then((data)=>{
        if(data)
        {
            bcrypt.compare(userData.password,data.password,(err,success)=>{
                if(success){
                    jwt.sign(data.email,"kavin@3",(err,token)=>{
                        if(token){
                            res.send({"message":"User login successfull","Token":token});
                        }
                        else{
                            res.send("Token Generated successfully");
                        }
                    })
                    // res.send("User created successfully");
                }
                else{
                    res.send("Invalid credentials");
                }
            })
        }
        else{
            res.send("User not found");
        }
    })
})

app.post('/login',async(req,res)=>{
    let userData = req.body;
    try{
        let data = await userModel.findOne({email:userData.email});
        if(data)
        {
            bcrypt.compare(userData.password,data.password,(err,success)=>{
                if(success)
                {
                    jwt.sign(data.email,"kavin@3",(err,token)=>{
                        if(!err)
                        {
                            res.status(201).send({"message":"Token created successfully","token":token});
                        }else{
                            res.send("Token not ")
                        }
                    })
                }else{
                    res.send("Invalid password");
                }
            })
        }
        else{
            res.send("Email not found");
        }
    }
    catch(err){
        console.log(err);
    }
})

mongoose.connect('mongodb://localhost:27017/Kavin')
.then(()=>{
    console.log("Connected to MongoDB");
})
.catch((err)=>{
    console.log(err);
})

app.listen(7175,()=>{
    console.log("Connecting to server 7175");
})