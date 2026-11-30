// DOM - Document Object Model

// fronted ki js

// Dom ki 4 pillars hoti hai

// 1st pillar - Selection of an Element,
// 2nd pillar - Changing HTML,
// 3rd pillar - Changing CSS,
// 4th pillar - Event Listeners...

// // pillar 1 : Element ko sirf 1 bar select karo
// let h1 = document.querySelector("h1");

// // pillar 2: sedha HTML/text badlo (koi extra variale use nahi karna)
// h1.innerHTML = "YO YO ASHU BRO!";

// // pillar 3: CSS change karo
// h1.style.color = "black";
// h1.style.backgroundColor = "gold";

// h1.addEventListener("dblclick", function () {
//   console.log("Good Night Ashu!");
//   h1.innerHTML = "Good Night Ashu!"
// });

var h1 = document.querySelector("h1");
var btn = document.querySelector("button");

btn.addEventListener('click', function(){
    h1.innerHTML = "I am a Full-Stack Developer"
    h1.style.backgroundColor = 'gold';
    console.log("Hello Everyone");
})
