const express = require("express");
const mongoose = require("mongoose");

// Creating server in express
const app = express();
app.use(express.json());

let productSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please enter the name of the product"],
        min:[2,"Please make it 2 characters"]
    },
    price:{
        type:Number,
        required:[true,"Please enter the price of the product"],
        min:[100,"Minimum price should be 100"],
        max:[300000,"Maximum price cannot be more than 10000"]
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
        enum:["Clothing","HouseHold","Electronics"]
    }
})

//Model creation (or) Colllection creation
let productModel = mongoose.model("product",productSchema);

//Get all products
app.get("/products",(req,res)=>{
    productModel.find()
    .then((data)=>{
        res.send(data);
    })
    .catch((err)=>{
        res.send(err);
    })
})

//create new products
app.post("/products",(req,res)=>{
    let body = req.body; 
    productModel.create(body)
    .then(()=>{
        res.send({"message":"Product Added successfully"});
    })
    .catch((err)=>{
        console.log(err);
    });
})

//Update all products
app.put("/products",(req,res)=>{
    res.send("Updating all products");
})

//Update a specific product
app.patch("/products",(req,res)=>{
    res.send("Updating a specific product");
})

//Delete products
app.delete("/products",(req,res)=>{
    res.send("Deleting products");
})

//Connecting mongoDB
mongoose.connect("mongodb://localhost:27017/Kavin")
.then(()=>{
    console.log("Connected to MongoDB");
})
.catch((err)=>{
    console.log(err);
})

//Connecting to port number
app.listen(7175,()=>{
    console.log("Server is running on Port 7175");
});