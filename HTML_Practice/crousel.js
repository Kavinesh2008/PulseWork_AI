let ml = 0;
// setInterval(()=>{
//     console.log("Power Fail");
//     console.log("Power on");
// },2000)
// setTimeout(()=>{
//     console.log("Power off");
//     console.log("Power On");
// },2000);
let a = document.getElementById("parent");
setInterval(()=>{
    a.style.marginLeft = -ml+"%";
    a.style.transition = "2s";
    ml = ml+100;
    setTimeout(()=>{
        if(ml>400)
        {
            a.style.marginLeft=0;
            ml=100;
            a.style.transition="0s";
        }
    },1500)
},2000);
