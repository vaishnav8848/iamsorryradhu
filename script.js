document.addEventListener("DOMContentLoaded",()=>{

const PASSWORD = "Iforgiveyouguddu";

const unlockBtn =
document.getElementById("unlockBtn");

const passwordInput =
document.getElementById("passwordInput");

const mainMusic =
document.getElementById("mainMusic");

const secondaryMusic =
document.getElementById("secondaryMusic");

mainMusic.volume = 0.45;
secondaryMusic.volume = 0.45;

unlockBtn.addEventListener("click",checkPassword);

function checkPassword(){

const input =
passwordInput.value.trim();

if(input === PASSWORD){

document.getElementById("passwordScreen")
.style.display = "none";

playMainMusic();

createParticles();

startGame();

typeWriter();

}
else{

document.getElementById("wrongPassword")
.innerHTML =
"Wrong Password 🥺";

}

}

window.nextPage = function(num){

document.querySelectorAll(".page")
.forEach(page=>{

page.classList.remove("active");

});

document.getElementById("page"+num)
.classList.add("active");

window.scrollTo(0,0);

if(num === 3){

playSecondary("song1.mp3");

}
else{

playMainMusic();

}

}

function playMainMusic(){

secondaryMusic.pause();

mainMusic.play();

}

function playSecondary(song){

mainMusic.pause();

secondaryMusic.src = song;

secondaryMusic.play();

}

const text = `
Today I realized something terrifying.

The thought of losing you hurt you more than any exam ever could.

And the fact that I caused those tears...
will stay in my heart forever.
`;

let i = 0;

function typeWriter(){

const target =
document.getElementById("typeText");

if(i < text.length){

target.innerHTML += text.charAt(i);

i++;

setTimeout(typeWriter,45);

}

}

const slider =
document.getElementById("forgiveSlider");

const meter =
document.getElementById("meterText");

slider.oninput = ()=>{

if(slider.value < 30){

meter.innerHTML =
"Danger Level : EXTREME 😭";

}
else if(slider.value < 70){

meter.innerHTML =
"Maybe I survive 🥺";

}
else{

meter.innerHTML =
"YAYYYY ❤️";

}

};

window.correctAnswer = function(btn){

btn.style.background = "#ff4f81";

btn.style.color = "white";

document.getElementById("quizResult")
.innerHTML =
"Correct 😭❤️";

}

window.wrongAnswer = function(){

document.getElementById("quizResult")
.innerHTML =
"Wrong 😭";

}

window.generateLove = function(){

const love =
Math.floor(Math.random()*10)+91;

document.getElementById("loveResult")
.innerHTML =
love + "% ❤️";

}

window.forgiveMe = function(){

document.getElementById("finalMessage")
.style.display = "block";

createConfetti();

}

function createParticles(){

const container =
document.querySelector(".background-hearts");

for(let i=0;i<50;i++){

let heart =
document.createElement("div");

heart.classList.add("particle");

heart.innerHTML = "❤️";

heart.style.left =
Math.random()*100+"vw";

heart.style.animationDuration =
(Math.random()*6+5)+"s";

heart.style.fontSize =
(Math.random()*20+14)+"px";

container.appendChild(heart);

}

}

let score = 0;
let gameStarted = false;

function startGame(){

if(gameStarted) return;

gameStarted = true;

setInterval(()=>{

const area =
document.getElementById("gameArea");

if(!area) return;

let item =
document.createElement("div");

item.classList.add("fall");

item.innerHTML = "❤️";

item.style.left =
Math.random()*90+"%";

item.style.animationDuration =
(Math.random()*3+2)+"s";

area.appendChild(item);

item.onclick = ()=>{

score++;

document.getElementById("score")
.innerHTML = score;

item.remove();

};

setTimeout(()=>{
item.remove();
},5000);

},850);

}

function createConfetti(){

for(let i=0;i<120;i++){

let conf =
document.createElement("div");

conf.style.position = "fixed";

conf.style.width = "10px";
conf.style.height = "10px";

conf.style.background =
`hsl(${Math.random()*360},100%,70%)`;

conf.style.left =
Math.random()*100+"vw";

conf.style.top = "-10px";

document.body.appendChild(conf);

conf.animate([
{
transform:'translateY(0px)'
},
{
transform:'translateY(100vh)'
}
],{
duration:4000
});

setTimeout(()=>{
conf.remove();
},4000);

}

}

});