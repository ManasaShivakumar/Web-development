let gameSeq = [];
let userSeq = [];
let btns = ["red", "green", "blue", "yellow"];
let h2 = document.querySelector("h2");
let heighest = 0;
let started = false;
let level = 0;

document.addEventListener("keypress", function () {
  if (started == false) {
    started = true;
    levelUp();
  }
});

function btnFlash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 300);
}

function levelUp() {
  userSeq = [];
  level++;
  h2.innerText = `Level ${level}`;

  let randIdx = Math.floor(Math.random() * 3);
  let randcolor = btns[randIdx];
  gameSeq.push(randcolor);
  let ranBtn = document.querySelector(`.${randcolor}`);
  btnFlash(ranBtn);
}

function checkAns(idx) {
  if (userSeq[idx] == gameSeq[idx]) {
    if (userSeq.length == gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    heighest = Math.max(heighest, level);
    h2.innerHTML = `Game Over! Your Score Was <b>${level}</b><br></br>Heighest Score Till Now ${heighest}<br></br>Press any key to start.`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function () {
      document.querySelector("body").style = null;
    }, 250);
    reset();
  }
}
function reset() {
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
}
function btnpress() {
  let btn = this;
  btnFlash(btn);

  userColor = btn.getAttribute("id");
  userSeq.push(userColor);
  checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
  btn.addEventListener("click", btnpress);
}

