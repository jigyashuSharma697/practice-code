// DOM learn what matters


// ---> What is DOM?      Document Object Model
// ---> 4 pillars of DOM
// ---> Simple example of bulb or whatever clicking on the same button.
// ---> Multiple Events
// ---> selecting multiple elements at a same time
// ---> setInterval
// ---> setTimeout
// ---> Future projects


var h1 = document.querySelector('#bulb');


var btn = document.querySelector('button');

let count = 0;

btn.addEventListener('click', function(){
    if(count%2==0){
        btn.innerText = "Bulb is ON";
        h1.style.backgroundColor = "yellow";
    }
    else{
        btn.innerText = "Bulb is OFF";
        h1.style.backgroundColor = "gray";
    }
    count++;
})

