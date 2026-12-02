// JS - the language 

var box = document.querySelector("#box");
var btn = document.querySelector("button")

btn.addEventListener('click', function(){
    var m = Math.floor(Math.random()*255);
    var m1 = Math.floor(Math.random()*255);
    var m2 = Math.floor(Math.random()*255);
    box.style.backgroundColor = `rgb(${m},${m1},${m2})`
    btn.style.backgroundColor = `rgb(${m},${m1},${m2})`
})