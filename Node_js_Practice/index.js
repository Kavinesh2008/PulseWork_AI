
// const fs = require('fs');

//Sync Manner
// let data = fs.readFileSync("Avengers.txt","utf-8");
// console.log(data);

//Async Manner
// fs.readFile("Avengers.txt","ascii",(data,err)=>{
//     if(!err){
//         console.log(data);
//     }
//     else{
//         console.log(err);
//     }
// })

// Sync - Write
// let data = fs.readFileSync("Avengers.txt","utf-8");
// fs.writeFileSync("Avengers.txt","\nDoctor Doom");
// let data1 = fs.readFileSync("Avengers.txt","utf-8");
// console.log(data1);

// Async - Write
// fs.writeFile("Avengers.txt","Doctor Strange",(data,err)=>{
//     console.log(data);
//     console.log(err);
// })

// Sync-Append 
// let upd = fs.appendFileSync("Avengers.txt","\nDoctor Strange");
// console.log(upd);
// fs.appendFileSync("Avengers.txt","\nIron Man");

//Async - Append
// fs.appendFile("Avengers.txt","\nSpider Man",(data,err)=>{
//      console.log(err);
// })

//Sync - Delete
// let del = fs.unlinkSync("Avengers.txt");
// console.log(del);

// const os = require('os');
// console.log(os.tmpdir());

//find and filter
// let a = [66,33,44,55,987,44];
// let b = a.filter((e)=>{
//     return e==44;
// })
// console.log(b);

//slice
let a = [66,33,44,44,55,44,987];
a.splice(2,1,18,19,20);
console.log(a);
