const express = require('express')
const mongoose = require('mongoose')

const app = express();
app.use(express.json());

let recipeSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please enter the name"],
        min:[2,"Please make it two characters"]
    },
    price:{
        type:Number,
        required:[true,"Please enter the price"],
        min:[100,"Minimum price should be 100"],
        max:[5000,"Maximum price should be 5000"]
    },
    quantity:{
        type:Number,
        required:[true,"Please enter the quantity of the product"],
        min:[1,"Minimum quantity should be 1"],
        max:[1000,"Maximum quantity should be 1000"]
    },
    category:{
        type:String,
        required:[true,"Please enter the category of the product"],
        enum:["veg","non-veg"]
    }
})

let recipeModel = mongoose.model("recipe",recipeSchema);

app.get("/recipes",(req,res)=>{
    recipeModel.find()
    .then((data)=>{
        res.send(data);
    })
    .catch((err)=>{
        res.send(err);
    })
})

app.post("/recipes",(req,res)=>{
    let body = req.body;
    recipeModel.create(body)
    .then(()=>{
        res.send({"message":"Recipe created successfully"});
    })
    .catch((err)=>{
        res.send(err);
    })
})

app.put("/recipes",(req,res)=>{
    res.send("Recipe updated successfully");
})

app.patch("/recipes",(req,res)=>{
    res.send("Specific recipe updated successfully");
})

app.delete("/recipes",(req,res)=>{
    res.send("Recipe deleted successfully");
})

mongoose.connect("mongodb://localhost:27017/Kavin")
.then(()=>{
    console.log("connected to mongoDB");
})
.catch((err)=>{
    console.log(err);
})

app.listen(7175,()=>{
    console.log("connecting to server 7175");
})