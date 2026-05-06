let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;
let h2 = document.querySelector("h2");

document.addEventListener("keypress",function(){
      if(started == false){
         started = true;
      }
      levelUp();
})

function gameflash (ranBtn) {
    ranBtn.classList.add("flash");
    setTimeout(function() {
         ranBtn.classList.remove("flash");
    },250);
}

function userflash (ranBtn) {
    ranBtn.classList.add("userflash");
    setTimeout(function() {
         ranBtn.classList.remove("userflash");
    },250);
}

function levelUp () {
       userSeq = [];
       level++;
       h2.innerText = `Level ${level}`;
       let ranIdx = Math.floor(Math.random()*3);
       let ranColor = btns[ranIdx];
       let ranBtn = document.querySelector(`.${ranColor}`);
       gameSeq.push(ranColor);
       gameflash(ranBtn);
}

function checkAns (idx) {
      
      if(userSeq[idx] === gameSeq[idx]){
          if(userSeq.length == gameSeq.length){
              setTimeout(levelUp,1000);
          }
      } else{
         h2.innerHTML = `Game Over! Your score was <b>${level-1}<b> <br>  Press any key to start.`;
         document.querySelector("body").style.backgroundColor = "red";
         setTimeout(function (){
         document.querySelector("body").style.backgroundColor = "white";
         },150)
       reset();
      }
}

 function btnPress () {
      let btn = this;
      userflash(btn);

      let userColor = btn.getAttribute("id");
      userSeq.push(userColor);
      checkAns(userSeq.length-1);
} 

let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns){
       btn.addEventListener("click",btnPress);
}

function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}












