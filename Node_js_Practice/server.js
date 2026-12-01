const http = require('http');
const fs = require('fs');

http.createServer((req,res)=>{
    // res.end("Welcome to my server!");
    // console.log(req.url,req.method);
    if(req.url==="/products" && req.method==="GET"){
        let data = fs.readFileSync("products.json","utf-8");
        res.end(data);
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
})
.listen(7175)


