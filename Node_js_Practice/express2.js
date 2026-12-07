const express = require("express");
const mongoose = require("mongoose");

//creating a server
const app = express();
app.use(express.json());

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
app.get("/plants",(req,res)=>{
    plantModel.find()
    .then((data)=>{
        res.send(data);
    })
    .catch((err)=>{
        res.send(err);
    })
})

//Getting a specific plant
app.get("/plants/:id",(req,res)=>{
    let userId = req.params.id;
    plantModel.findOne({_id:userId})
    .then((data)=>res.send(data))
    .catch((err)=>console.log(err));
})

app.post("/plants",(req,res)=>{
    let userData = req.body;
    plantModel.create(userData)
    .then(()=>{
        res.send({"message":"Plant data created successfully"});
    })
    .catch((err)=>{
        res.send(err);
    })
})

app.put("/plants",(req,res)=>{

})

app.patch("/plants/:id",(req,res)=>{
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

app.delete("/plants/:id",(req,res)=>{
    let userId = req.params.id;
    plantModel.findByIdAndDelete(userId)
    .then(()=>res.send("Plant data deleted successfully"))
    .catch((err)=>console.log(err));
})

//connecting to mongoDB
mongoose.connect("mongodb://localhost:27017/Kavin")
.then(()=>{
    console.log("Connected to MongoDB");
})
.catch((err)=>{
    console.log(err);
})

//Connecting a port
app.listen(7175,()=>{
    console.log("Server connected to port 7175");
})