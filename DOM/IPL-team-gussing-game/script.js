let iplTeams = [
  {
    team: "CSK",
    primary: "#FFFF3C",
    secondry: "#0081E9",
    fullname: "Chennai Super Kings",
    trophies: 5,
    captain: "Ruturaj Gaikwad"
  },
  {
    team: "MI",
    primary: "#004BA0",
    secondry: "#D1AB3E",
    fullname: "Mumbai Indians",
    trophies: 5,
    captain: "Hardik Pandya"
  },
  {
    team: "KKR",
    primary: "#3A225D",
    secondry: "#B3A123",
    fullname: "Kolkata Knight Riders",
    trophies: 3,
    captain: "Ajinkya Rahane"
  },
  {
    team: "RCB",
    primary: "#EC1C24",
    secondry: "#2B2A29",
    fullname: "Royal Challengers Bengaluru",
    trophies: 1,
    captain: "Rajat Patidar"
  },
  {
    team: "SRH",
    primary: "#F26522",
    secondry: "#000000",
    fullname: "Sunrisers Hyderabad",
    trophies: 1,
    captain: "Pat Cummins"
  },
  {
    team: "RR",
    primary: "#EA1A85",
    secondry: "#004BA0",
    fullname: "Rajasthan Royals",
    trophies: 1,
    captain: "Sanju Samson"
  },
  {
    team: "GT",
    primary: "#1B2133",
    secondry: "#B89D50",
    fullname: "Gujarat Titans",
    trophies: 1,
    captain: "Shubman Gill"
  },
  {
    team: "DC",
    primary: "#0078BC",
    secondry: "#EF1B23",
    fullname: "Delhi Capitals",
    trophies: 0,
    captain: "Axar Patel"
  },
  {
    team: "PBKS",
    primary: "#ED1B24",
    secondry: "#DCDDDF",
    fullname: "Punjab Kings",
    trophies: 0,
    captain: "Shreyas Iyer"
  },
  {
    team: "LSG",
    primary: "#0057E2",
    secondry: "#F26522",
    fullname: "Lucknow Super Giants",
    trophies: 0,
    captain: "Rishabh Pant"
  }
];

var main = document.querySelector('#box')
var h1 = document.querySelector('h1')
var h2 = document.querySelector('h2')
var h3 = document.querySelector('h3')
var h4 = document.querySelector('h4')
var body = document.querySelector('body')
var btn = document.querySelector('button')



btn.addEventListener('click', function(){
  var num = Math.floor(Math.random()*iplTeams.length);
  let winner = iplTeams[num];

  h1.innerText = winner.team;
  h2.innerText = winner.fullname;
  h3.innerText = `Captain: ${winner.captain}`;
  h4.innerText = `Trophies: ${winner.trophies}`;


  body.style.backgroundColor = winner.secondry;
  main.style.backgroundColor = winner.primary;
  main.style.color = winner.secondry;
})