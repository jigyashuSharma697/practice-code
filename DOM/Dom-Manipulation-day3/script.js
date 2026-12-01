// DOM learn what matters


// ---> What is DOM?      Document Object Model
// ---> 4 pillars of DOM
// ---> Simple example of bulb or whatever clicking on the same button.
// ---> Multiple Events
// ---> selecting multiple elements at a same time
// ---> setInterval
// ---> setTimeout
// ---> Future projects

var h = document.querySelectorAll("h1");

h.forEach(function (element) {
    element.addEventListener("click", function () {
        element.style.color = "red";
        element.innerHTML = "I am Vengences";
    });
});