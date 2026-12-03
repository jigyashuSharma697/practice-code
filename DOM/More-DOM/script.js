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
var main = document.querySelector('main')

btn.addEventListener('click', function(){
    var div = document.createElement('div')

    var x = Math.random()*100;
    var y = Math.random()*100;
    var c1 = Math.floor(Math.random()*255);
    var c2 = Math.floor(Math.random()*255);
    var c3 = Math.floor(Math.random()*255);
    var r = Math.random()*360;

    div.style.height = '100px'
    div.style.width = '100px'

    div.style.left = x + '%'
    div.style.top = y + '%'
    div.style.rotate = r + 'deg'

    div.style.position = 'absolute'

    div.style.backgroundColor = `rgb(${c1},${c2},${c3})`

    main.appendChild(div);
})