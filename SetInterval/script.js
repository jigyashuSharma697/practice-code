var btn = document.querySelector('button');
var h2 = document.querySelector('h2')
var inner = document.querySelector('#inner');

var num = 30 + Math.floor(Math.random()*50)

var grow = 0;

btn.addEventListener('click', function(){
    btn.style.pointerEvents = 'none'
    var set = setInterval(function(){
        grow++
        h2.innerHTML = grow + '%'
        inner.style.width = grow+'%'
    }, num);

    setTimeout(()=>{
        clearInterval(set)
        btn.innerHTML = "Downloaded"
        btn.style.opacity = 0.5
    },num*100)
})



// https://www.youtube.com/watch?v=_rmSp20X4wo