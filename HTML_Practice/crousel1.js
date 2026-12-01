let ml=0;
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