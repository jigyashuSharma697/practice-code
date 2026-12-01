var h1 = document.querySelector('h1');
var btn = document.querySelector('button');
let decBtn = document.querySelector('#dec');
let incBtn = document.querySelector('#inc');


btn = addEventListener('click', function(){
    // h1.innerHTML = "I am Vengences";
    // h1.style.color = "red";
    // h1.style.fontSize = '4rem';
})


// 4 pillars of dom


// - selection
    //  - querySelector
    //  - getElementById
    //  - querySelectorAll


// - Changing HTML
    //  - textContent
    //  - innerHTML


// - Changing CSS
// - Event Listeners


// id ko select karne ke liye getElementById use hota hai.
// var id = document.getElementById('hello');

btn = addEventListener('click', function(){
    // id.innerHTML = "I am Ashu Sharma I became a Software-Engineer"
    // id.style.color = 'red';
    // id.style.fontSize = "1rem"
}
)


let a = 0;


incBtn.addEventListener('click', function(){
    a++;
    h1.innerHTML = a;
})
decBtn.addEventListener('click', function(){
    a--;
    h1.innerHTML = a;
})


// https://www.youtube.com/watch?v=2IPEp_4obGw&t=22s

// https://www.youtube.com/watch?v=_7IR39v0KfU