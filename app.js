const scoreDisplay = document.getElementById("score-display");
const gameContainer = document.getElementById("game-Container");
let score = 0;
const colors = ['red'  , 'orange' , 'hotpink' , 'blue' ,  'skyblue', 'purple' ,  'yellow' , 'green' , 'lightgreen'];
function createColorBox(color){
    const box = document.createElement('div');
    box.classList.add("color-box");
    box.style.backgroundColor = color;
    box.addEventListener('click' , checkcolor);
    gameContainer.appendChild(box);
    return box;
}
function checkcolor(event){
const clickedBox = event.target;
const randomColor = colors[Math.floor(Math.random()*colors.length)];
if(clickedBox.style.backgroundColor===randomColor){
    score++;
    scoreDisplay.textContent = `Score: ${score}`;
    alert("Yay! You Matched the color 🎉")
}
else{
    alert(`The color was ${randomColor}. Try Again! 😊`)
}
}
for (let i = 0; i < colors.length; i++) {
  createColorBox(colors[i]);

}
