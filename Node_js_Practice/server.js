const http = require('http');
const fs = require('fs');
const url = require('url');

http.createServer((req,res)=>{
    let parsedUrl = url.parse(req.url,true);
    let id = parsedUrl.query.id;
    console.log(id);
    // res.end("Welcome to my server!");
    // console.log(req.url,req.method);
    if(req.url==="/products" && req.method==="GET" && id===undefined){
        let data = fs.readFileSync("products.json","utf-8");
        res.end(data);
    }
    else if(parsedUrl.pathname==="/products" && req.method==="GET" && id!==undefined)
    {
        let data = fs.readFileSync("products.json","utf-8");
        let AOB = JSON.parse(data);
        let foundData = AOB.find((e)=>{
            return e.id == id;
        })
        if(foundData){
            res.end(JSON.stringify(foundData));
        }
        else{
            res.end("Product not found");
        }
    }
    else if(req.url==="/products" && req.method==="POST"){
        let newData = "";
        //req-on => Pipeline connection between client and server
        req.on("data",(chunk)=>{
            newData = newData+chunk;
        })
        req.on("end",()=>{
            let products = fs.readFileSync("products.json","utf-8");
            let AOB = JSON.parse(products);
            let newProd = JSON.parse(newData);
            AOB.push(newProd);
            fs.writeFile("products.json",JSON.stringify(AOB),(data,err)=>{
                if(!err)
                {
                    res.end("Products created successfully");
                }
                else{
                    res.end(err);
                }
            });
        });
    }
    else if(req.url==="/products" && req.method==="DELETE"){
        res.end("Deleting a product");
    }
    else if(req.url==="/products" && req.method==="PUT"){
        res.end("Updating a product");
    }
    else if(req.url==="/products" && req.method==="PATCH"){
        res.end("Updating a specific method");
    }
    else if(req.url==="/recipes" && req.method==="GET"){
        let data = fs.readFileSync("recipes.json","utf-8");
        res.end(data);
    }
    else if(req.url==="/recipes" && req.method==="POST"){
        let newData="";
        req.on("data",(chunk)=>{
            newData = newData+chunk;
        })
        req.on("end",()=>{
        let data = fs.readFileSync("recipes.json","utf-8");
        let AOB = JSON.parse(data);
        let newRecipe = JSON.parse(newData);
        AOB.push(newRecipe);
        fs.writeFile("recipes.json",JSON.stringify(AOB),(data,err)=>{
            if(!err)
            {
                res.end("Recipe created successfully");
            }
            else{
                res.end(err);
            }
        });
    });
    }
    else if(req.url==="/recipes" && req.method==="PUT"){
        res.end("Updating recipes");
    }
    else if(req.url==="/recipes" && req.method==="PATCH"){
        res.end("Updating a specific recipe");
    }
    else if(req.url==="/recipes" && req.method==="DELETE"){
        res.end("Deleting a recipe");
    }

})
.listen(7175)


