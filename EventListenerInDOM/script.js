var cursor = document.querySelector('img')


var main = document.querySelector('#box')

main.addEventListener('mousemove',(elm)=>{
    cursor.style.left = elm.x + 'px'
    cursor.style.top = elm.y + 'px'
})

