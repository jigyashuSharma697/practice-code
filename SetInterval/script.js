// setInterval  -  controlled loop

// setInterval rokne ke liye clear interval use kiya jata hai 



var a = 0;


var hello = setInterval(()=>{
    a++;
    console.log(a)
},100);

setTimeout(()=>{
    clearInterval(hello)
}, 10000)