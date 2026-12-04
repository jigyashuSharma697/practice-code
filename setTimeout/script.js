//sync // ek time par ek hi chiz kr sakte hai
//asyn // ek time par kafi chiz kr sakte hai like multitasking...


// setTimeout  -  Delay...
// setInterval  -  controlling loops

// setInterval rokne ke liye clear interval use kiya jata hai 





var main = document.querySelector('main')
var btn = document.querySelector('button')

btn.addEventListener('click', function(){
    var h = document.createElement('h1')
    
    h.innerHTML = 'Processsing...'
    h.style.color = 'yellow'

    // setTimeout(function(){
    //     h.innerHTML = 'Hello Ashu!'
    //     h.style.color = 'red'
    // },10000)
    setInterval(function(){
        h.innerHTML = 'Hello Ashu!'
        h.style.color = 'red'
    },10000)


    main.appendChild(h)
})