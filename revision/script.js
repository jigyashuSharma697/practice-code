import {greetingH1, rot} from './text.js'
// var arr = [10,20,30,40];


// var arr2 = [arr[0],arr[1],arr[2],arr[3],...arr]

// console.log(arr2)
// console.log(arr)


// var obj = {
//     user:"ashu",
//     age:21,
//     city:'Delhi',
//     skills: ['js','react', 'next']
// }

// var {skills} = obj
// console.log(obj)

// var[first, ...skills1] = skills

// console.log(skills1)



// console.log(hi.name)
// console.log(queen)
// console.log(player1)
// console.log(player2)
// console.log(player3)
// console.log(player4)
// console.log(player5)

// import hi from './app.js'

// import { queen } from './app.js'

// import { player1, player2, player3, player4, player5 } from './app.js'


import dance from './app.js'
import text from './text.js';

console.log(text);
dance();


var h1 = React.createElement('h1',{id:"hello"},"HELLO ASHU!")
var h2 = React.createElement('h2',{id:"hello"},"HELLO ASHU!")

var div = React.createElement("div",{id:"box"},[h1,h2])

var root = ReactDOM.createRoot(document.querySelector('#root'))

root.render(div)


rot.render(greetingH1())