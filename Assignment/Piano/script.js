var sounds = {
  a: new Audio("https://raw.githubusercontent.com/fuhton/piano-mp3/master/piano-mp3/C4.mp3"),
  s: new Audio("https://raw.githubusercontent.com/fuhton/piano-mp3/master/piano-mp3/D4.mp3"),
  d: new Audio("https://raw.githubusercontent.com/fuhton/piano-mp3/master/piano-mp3/E4.mp3"),
  f: new Audio("https://raw.githubusercontent.com/fuhton/piano-mp3/master/piano-mp3/F4.mp3"),
  g: new Audio("https://raw.githubusercontent.com/fuhton/piano-mp3/master/piano-mp3/G4.mp3")
};

// Keyboard dabane par sound + &.active animation
document.body.addEventListener("keydown", (elm) => {
  var key = elm.key.toLowerCase();

  if (sounds[key]) {
    sounds[key].currentTime = 0;
    sounds[key].play();

    var box = document.querySelector(`.key[data-key="${key}"]`);
    box.classList.add("active");
    setTimeout(() => {
      box.classList.remove("active");
    }, 150);
  }
});]

document.querySelectorAll(".key").forEach((box) => {
  box.addEventListener("click", () => {
    var key = box.getAttribute("data-key");

    sounds[key].currentTime = 0;
    sounds[key].play();

    box.classList.add("active");
    setTimeout(() => {
      box.classList.remove("active");
    }, 150);
  });
});