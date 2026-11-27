// // console.log(document.getElementById("box"));//the div is dynamic element now not static element
// let box = document.getElementById("box");
// console.log(box);
// // box.innerText="Kavinesh";
// box.innerHTML="<h1>Kavinesh</h1>";//h1 - Dynamic element
// box.style.backgroundColor="pink";
// box.style.width="100%";
// //Event Listener
// function change()
// {
//     box.style.backgroundColor="green";
// }
// function revert()
// {
//     box.style.backgroundColor="pink";
// }
let body = document.getElementsByTagName("body")[0];
console.log(body);
function toggle()
{
    body.classList.toggle("dark");
}
