var sounds = {
  a: new Audio("https://raw.githubusercontent.com/fuhton/piano-mp3/master/piano-mp3/C4.mp3"),
  s: new Audio("https://raw.githubusercontent.com/fuhton/piano-mp3/master/piano-mp3/D4.mp3"),
  d: new Audio("https://raw.githubusercontent.com/fuhton/piano-mp3/master/piano-mp3/E4.mp3"),
  f: new Audio("https://raw.githubusercontent.com/fuhton/piano-mp3/master/piano-mp3/F4.mp3"),
  g: new Audio("https://raw.githubusercontent.com/fuhton/piano-mp3/master/piano-mp3/G4.mp3")
};

document.body.addEventListener('keydown',(elm)=> {
    var key = elm.key.toLowerCase();

    if (key === 'a'){
        sounds.a.currentTime = 0;
        sounds.a.play();
    } else if (key === "s") {
    sounds.s.currentTime = 0;
    sounds.s.play();
  } else if (key === "d") {
    sounds.d.currentTime = 0;
    sounds.d.play();
  } else if (key === "f") {
    sounds.f.currentTime = 0;
    sounds.f.play();
  } else if (key === "g") {
    sounds.g.currentTime = 0;
    sounds.g.play();
  }
})