var allbtn = document.querySelectorAll('button')


allbtn.forEach(function(elm){
    elm.addEventListener('click',function(){
        if(elm.textContent.trim() === 'Add Friend'){
            elm.textContent = 'Remove Friend'
        }
        else{
            elm.textContent = 'Add Friend'
        }
    })
})