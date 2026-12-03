// // create Element
// // appending a child

// var btn = document.querySelector('button')

// btn.addEventListener('click',function(){
// var h1 = document.createElement('h1')
//     h1.innerHTML = 'Hello guys'
//     document.body.appendChild(h1);
//     console.log(h1);
// })


// var btn = document.querySelector('button')
// var main = document.querySelector('#main')


// btn.addEventListener('click', function(){
//     var h1 = document.createElement('button')
//     main.appendChild(h1)
//     h1.innerHTML = 'Download Js'
//     h1.style.color = 'red';
//     h1.style.backgroundColor = 'cyan'
// })

var btn = document.querySelector('button')
var main = document.querySelector('main');

var arr = [
  "Code likh kar aur GitHub par push karke seekhta hai",
  "Self-reliant mindset ke saath khud skills build karta hai",
  "Der raat tak focus karke bugs solve karne ka stamina hai",
  "Coding aur creative AI storytelling dono mein strong hai",
  "Padhai ke saath farming aur ghar ke kaam bhi sambhalta hai",
  "Bina sugarcoating ke seedha aur practical decision leta hai",
  "Global tech roles aur cybersecurity ka long-term vision rakhta hai"
];

btn.addEventListener('click', function(){

    var h = document.createElement('h1');

    var left = Math.random()*101;
    var top = Math.random()*101;
    var r = Math.random()*366;
    var a = Math.floor(Math.random()*arr.length);
    
    h.innerHTML = arr[a];
    h.style.position = 'absolute' 
    h.style.left = left + '%'
    h.style.top = top + '%'
    h.style.rotate = r + 'deg'
    main.appendChild(h)
    h.style.fontSize = '1rem'
})