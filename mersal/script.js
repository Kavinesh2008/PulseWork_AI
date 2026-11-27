let a = {
    name:"Kavin",
    age:18,
    cgpa:9
};

let b = {
    name:"Kishore",
    age:19,
    cgpa:8
};

let c = {
    name:"lingesh",
    age:18,
    cgpa:9
};

let d = [a,b,c];
d.forEach((element,value,array)=>{
    console.log(element.name);
})