"use strict"

// // var main=document.getElementById("news")
// // .firstElementChild.children[2].firstElementChild.innerHTML="salamla b r";
// // console.log(main);
// var button =document.querySelector("button")
// // console.log(button);
// button.addEventListener("click",function () {
//     var region = this.parentNode.lastElementChild.previousElementSibling
//     console.log(region);
    
    
// })


var button = document.querySelector("button");

button.addEventListener("click", function () {
    var main = this.nextElementSibling; // .main
    var region = main.querySelectorAll(".region")[1]; // masalli

    region.style.color = "red";
});
